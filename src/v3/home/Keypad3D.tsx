"use client";
/* The homepage hero object: a 3D phone keypad you can dial.
   Hover a key and it lifts; click it, tap it or type a digit on your keyboard and it presses, glows and
   sends a ripple across the slab. Enter (or the Call key) "places" the call. On load it dials a demo number once.
   Scroll tilts the keypad toward you. Three.js loads lazily, pauses off-screen and in hidden tabs, draws one still
   frame for reduced motion and falls back to a flat CSS keypad without WebGL. */
import { useCallback, useEffect, useRef, useState } from "react";

const KEYS: [string, string][] = [
  ["1", ""], ["2", "ABC"], ["3", "DEF"],
  ["4", "GHI"], ["5", "JKL"], ["6", "MNO"],
  ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
  ["*", ""], ["0", "+"], ["#", ""],
];
const CALL = "call";
const MAX = 10;
const DEMO = "8047182290";

type Status = "idle" | "ringing" | "live";
type Api = { press: (k: string) => void; call: () => void; hang: () => void };

/** +91 80 4718 2290 */
const fmt = (d: string) => {
  const parts = [d.slice(0, 2), d.slice(2, 6), d.slice(6, 10)].filter(Boolean);
  return parts.join(" ");
};

export function Keypad3D() {
  const stage = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const [digits, setDigits] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [flat, setFlat] = useState(false);
  const digitsRef = useRef("");
  const statusRef = useRef<Status>("idle");
  const timers = useRef<number[]>([]);
  const demo = useRef(true);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const setD = (d: string) => {
    digitsRef.current = d;
    setDigits(d);
  };
  const setS = (s: Status) => {
    statusRef.current = s;
    setStatus(s);
  };

  /** One key event, from the canvas, the CSS fallback, the keyboard or the demo. */
  const fire = useCallback((k: string, user: boolean) => {
    if (user && demo.current) {
      demo.current = false;
      clearTimers();
      if (statusRef.current !== "idle") {
        setS("idle");
        api.current?.hang();
      }
      setD("");
    }
    if (k === CALL) {
      if (statusRef.current !== "idle") {
        setS("idle");
        api.current?.hang();
        api.current?.press(CALL);
        return;
      }
      api.current?.press(CALL);
      if (!digitsRef.current) return;
      setS("ringing");
      api.current?.call();
      later(() => setS("live"), 1700);
      return;
    }
    if (k === "back") {
      setD(digitsRef.current.slice(0, -1));
      return;
    }
    if (k === "clear") {
      setS("idle");
      api.current?.hang();
      setD("");
      return;
    }
    api.current?.press(k);
    if (statusRef.current !== "idle") {
      // pressing keys during a call is DTMF: the number stays
      return;
    }
    if (/[0-9]/.test(k) && digitsRef.current.length < MAX) setD(digitsRef.current + k);
  }, []);

  /* physical keyboard, only while the keypad is on screen and nothing else has focus */
  useEffect(() => {
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.intersectionRatio > 0.3), { threshold: [0, 0.3, 0.6] });
    if (stage.current) io.observe(stage.current);
    const down = (e: KeyboardEvent) => {
      if (!visible || e.metaKey || e.ctrlKey || e.altKey) return;
      const a = document.activeElement;
      const free = !a || a === document.body || stage.current?.contains(a);
      if (!free || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
      const k = e.key;
      if (/^[0-9*#]$/.test(k)) fire(k, true);
      else if (k === "+") fire("0", true);
      else if (k === "Backspace") fire("back", true);
      else if (k === "Escape") fire("clear", true);
      else if (k === "Enter") {
        e.preventDefault();
        fire(CALL, true);
      } else return;
    };
    addEventListener("keydown", down);
    return () => {
      io.disconnect();
      removeEventListener("keydown", down);
    };
  }, [fire]);

  /* the Three.js scene */
  useEffect(() => {
    const el = host.current;
    const st = stage.current;
    if (!el || !st) return;
    let disposed = false;
    let cleanup = () => {};
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    Promise.all([
      import("three"),
      import("three/examples/jsm/geometries/RoundedBoxGeometry.js"),
      import("three/examples/jsm/environments/RoomEnvironment.js"),
      import("three/examples/jsm/postprocessing/EffectComposer.js"),
      import("three/examples/jsm/postprocessing/RenderPass.js"),
      import("three/examples/jsm/postprocessing/UnrealBloomPass.js"),
      import("three/examples/jsm/postprocessing/OutputPass.js"),
    ]).then(([THREE, { RoundedBoxGeometry }, { RoomEnvironment }, { EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }]) => {
      if (disposed) return;
      const probe = document.createElement("canvas");
      if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return setFlat(true);
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch {
        return setFlat(true);
      }
      const BG = 0x0a0a0a;
      renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      renderer.setClearColor(BG, 1);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      el.appendChild(renderer.domElement);

      /* render loop state: runs only while visible, and sleeps when nothing is moving */
      let raf = 0;
      let onScreen = true;
      let awakeUntil = 0;
      const bin: { dispose: () => void }[] = [];
      const keep = <T extends { dispose: () => void }>(o: T) => (bin.push(o), o);

      const scene = new THREE.Scene();
      const pmrem = keep(new THREE.PMREMGenerator(renderer));
      const envRT = keep(pmrem.fromScene(new RoomEnvironment(), 0.04));
      scene.environment = envRT.texture;
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

      /* lights: a cool key light, a violet rim from behind, and one light that jumps to the pressed key */
      scene.add(new THREE.AmbientLight(0xffffff, 0.08));
      const keyL = new THREE.DirectionalLight(0xf1ecff, 1.5);
      keyL.position.set(-4, 7, 5);
      scene.add(keyL);
      const rim = new THREE.DirectionalLight(0x8b5cf6, 2.4);
      rim.position.set(3, 2, -6);
      scene.add(rim);
      const flash = new THREE.PointLight(0xa67bff, 0, 3.2, 1.6);
      scene.add(flash);

      const rig = new THREE.Group(); // scroll + pointer motion
      const pad = new THREE.Group(); // the keypad itself
      rig.add(pad);
      scene.add(rig);

      /* glow on the "desk" under the keypad */
      const glowTex = (() => {
        const c = document.createElement("canvas");
        c.width = c.height = 256;
        const g = c.getContext("2d")!;
        const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        r.addColorStop(0, "rgba(140,90,255,.9)");
        r.addColorStop(0.35, "rgba(110,60,230,.35)");
        r.addColorStop(1, "rgba(80,40,200,0)");
        g.fillStyle = r;
        g.fillRect(0, 0, 256, 256);
        return keep(new THREE.CanvasTexture(c));
      })();
      const glow = new THREE.Mesh(
        keep(new THREE.PlaneGeometry(13, 13)),
        keep(new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })),
      );
      glow.rotation.x = -Math.PI / 2;
      glow.position.y = -0.36;
      pad.add(glow);

      /* the slab */
      const SX = 1.2;
      const SZ = 1.1;
      const KW = 1.04;
      const KD = 0.96;
      const KH = 0.34;
      const rows = 5;
      const zOf = (r: number) => (r - (rows - 1) / 2) * SZ;
      const base = new THREE.Mesh(
        keep(new RoundedBoxGeometry(SX * 3 + 0.42, 0.36, SZ * rows + 0.42, 5, 0.17)),
        keep(new THREE.MeshPhysicalMaterial({ color: 0x121212, roughness: 0.55, metalness: 0.35, clearcoat: 0.4, clearcoatRoughness: 0.5, envMapIntensity: 0.6 })),
      );
      base.position.y = -0.18;
      pad.add(base);
      // a thin violet seam around the top edge
      const seam = new THREE.Mesh(
        keep(new RoundedBoxGeometry(SX * 3 + 0.46, 0.02, SZ * rows + 0.46, 3, 0.18)),
        keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(0x7c4dff).multiplyScalar(0.9), toneMapped: false })),
      );
      seam.position.y = -0.04;
      pad.add(seam);

      /* key legends, drawn once on canvases (redrawn after the web font loads) */
      const legend = (main: string, small: string, w: number, h: number) => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const tex = keep(new THREE.CanvasTexture(c));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const draw = () => {
          const g = c.getContext("2d")!;
          g.clearRect(0, 0, w, h);
          g.fillStyle = "#fff";
          g.textAlign = "center";
          g.textBaseline = "middle";
          const font = getComputedStyle(document.body).fontFamily || "ui-sans-serif,system-ui,sans-serif";
          if (main === CALL) {
            g.font = `600 ${h * 0.34}px ${font}`;
            g.letterSpacing = `${h * 0.04}px`;
            g.fillText("CALL", w / 2 + h * 0.22, h / 2 + 2);
            // handset glyph
            g.save();
            g.translate(w / 2 - h * 0.52, h / 2);
            g.scale(h / 200, h / 200);
            g.lineWidth = 16;
            g.strokeStyle = "#fff";
            g.lineCap = "round";
            g.beginPath();
            g.moveTo(-34, -40);
            g.quadraticCurveTo(-46, 2, -8, 40);
            g.moveTo(-34, -40);
            g.lineTo(-18, -44);
            g.moveTo(-8, 40);
            g.lineTo(8, 32);
            g.stroke();
            g.restore();
          } else {
            g.font = `500 ${h * (main === "*" ? 0.62 : 0.44)}px ${font}`;
            g.fillText(main, w / 2, h * (small ? 0.42 : 0.5) + (main === "*" ? h * 0.08 : 0));
            if (small) {
              g.font = `600 ${h * 0.12}px ${font}`;
              g.letterSpacing = `${h * 0.03}px`;
              g.globalAlpha = 0.6;
              g.fillText(small, w / 2, h * 0.75);
              g.globalAlpha = 1;
            }
          }
          tex.needsUpdate = true;
        };
        draw();
        return { tex, draw };
      };

      type Key = {
        id: string;
        mesh: InstanceType<typeof THREE.Mesh>;
        mat: InstanceType<typeof THREE.MeshPhysicalMaterial>;
        lab: InstanceType<typeof THREE.MeshBasicMaterial>;
        x: number;
        z: number;
        y: number;
        down: number; // clock time of the last press
        waveAt: number; // clock time a ringing wave reaches this key, 0 when none
        glow: number; // 0..1, decays
        hover: number; // 0..1, eased
      };
      const keys: Key[] = [];
      const redraws: (() => void)[] = [];
      const capGeo = keep(new RoundedBoxGeometry(KW, KH, KD, 5, 0.14));
      const callGeo = keep(new RoundedBoxGeometry(SX * 2 + KW, KH, KD, 5, 0.14));
      const labGeo = keep(new THREE.PlaneGeometry(KW * 0.86, KD * 0.86));
      const callLabGeo = keep(new THREE.PlaneGeometry((SX * 2 + KW) * 0.6, KD * 0.6));
      const DIM = new THREE.Color(0x8c8c8c);
      const HOT = new THREE.Color(0xd9c8ff).multiplyScalar(2.4);
      const addKey = (id: string, small: string, x: number, z: number) => {
        const isCall = id === CALL;
        const mat = keep(
          new THREE.MeshPhysicalMaterial(
            isCall
              ? { color: 0x4c22c0, roughness: 0.32, metalness: 0.1, clearcoat: 0.8, clearcoatRoughness: 0.2, emissive: 0x4b1fd0, emissiveIntensity: 0.12, envMapIntensity: 0.7 }
              : { color: 0x1d1d1d, roughness: 0.42, metalness: 0.15, clearcoat: 0.7, clearcoatRoughness: 0.28, envMapIntensity: 0.7 },
          ),
        );
        const mesh = new THREE.Mesh(isCall ? callGeo : capGeo, mat);
        mesh.position.set(x, KH / 2 + 0.02, z);
        mesh.userData.id = id;
        const lg = isCall ? legend(CALL, "", 512, 160) : legend(id, small, 256, 236);
        redraws.push(lg.draw);
        const lab = keep(new THREE.MeshBasicMaterial({ map: lg.tex, transparent: true, color: isCall ? new THREE.Color(0xffffff) : DIM.clone(), toneMapped: false, depthWrite: false }));
        const plane = new THREE.Mesh(isCall ? callLabGeo : labGeo, lab);
        plane.rotation.x = -Math.PI / 2;
        plane.position.y = KH / 2 + 0.002;
        plane.raycast = () => {};
        mesh.add(plane);
        pad.add(mesh);
        keys.push({ id, mesh, mat, lab, x, z, y: mesh.position.y, down: -1e9, waveAt: 0, glow: 0, hover: 0 });
      };
      KEYS.forEach(([d, s], i) => addKey(d, s, ((i % 3) - 1) * SX, zOf(Math.floor(i / 3))));
      addKey(CALL, "", 0, zOf(4));
      document.fonts?.ready.then(() => !disposed && redraws.forEach((f) => f()));

      /* ripples: a small pool of rings on the slab */
      const ringGeo = keep(new THREE.RingGeometry(0.96, 1, 96));
      const rings = Array.from({ length: 8 }, () => {
        const m = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(0xa47bff).multiplyScalar(1.6), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
        const r = new THREE.Mesh(ringGeo, m);
        r.rotation.x = -Math.PI / 2;
        r.position.y = 0.012;
        r.visible = false;
        pad.add(r);
        return { r, m, t0: -1e9, life: 1, size: 3 };
      });
      let ringI = 0;
      const ripple = (x: number, z: number, now: number, size = 3, life = 1.1) => {
        const o = rings[ringI++ % rings.length];
        o.r.position.x = x;
        o.r.position.z = z;
        o.t0 = now;
        o.size = size;
        o.life = life;
        o.r.visible = true;
      };

      /* composer: bloom picks up only the bright legends, the seam and the rings */
      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.7, 0.55, 0.92);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());

      /* layout */
      let W = 1;
      let H = 1;
      let camDist = 1;
      const layout = () => {
        W = el.clientWidth || 1;
        H = el.clientHeight || 1;
        renderer.setSize(W, H, false);
        composer.setSize(W, H);
        camera.aspect = W / H;
        // keep the whole keypad in frame on narrow screens
        camDist = Math.max(1, Math.pow(1.2 / camera.aspect, 0.72));
        camera.updateProjectionMatrix();
      };
      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(el);

      /* input */
      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2(9, 9);
      const meshes = keys.map((k) => k.mesh);
      let hovered: Key | null = null;
      let px = 0;
      let py = 0;
      const pick = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(meshes, false)[0];
        return hit ? keys.find((k) => k.mesh === hit.object) || null : null;
      };
      const move = (e: PointerEvent) => {
        const r = st.getBoundingClientRect();
        px = ((e.clientX - r.left) / r.width) * 2 - 1;
        py = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (e.pointerType === "mouse") {
          hovered = pick(e);
          el.style.cursor = hovered ? "pointer" : "";
        }
        wake();
      };
      const leave = () => {
        hovered = null;
        px = py = 0;
        el.style.cursor = "";
      };
      const downH = (e: PointerEvent) => {
        const k = pick(e);
        if (k) fire(k.id, true);
      };
      st.addEventListener("pointermove", move);
      st.addEventListener("pointerleave", leave);
      el.addEventListener("pointerdown", downH);

      /* animation */
      const t0 = performance.now();
      let last = 0;
      let ringing = false;
      let lastRing = 0;
      let callStart = -1e9;
      const now = () => (performance.now() - t0) / 1000;
      const press = (id: string) => {
        const k = keys.find((q) => q.id === id);
        if (!k) return;
        const t = now();
        k.down = t;
        k.glow = 1;
        flash.position.set(k.x, 0.7, k.z);
        flash.intensity = 6;
        ripple(k.x, k.z, t, id === CALL ? 4.4 : 2.6);
        wake();
      };
      api.current = {
        press,
        call: () => {
          ringing = true;
          callStart = now();
          lastRing = -1;
          wake();
        },
        hang: () => {
          ringing = false;
          wake();
        },
      };

      const tmp = new THREE.Color();
      let scrollP = 0;
      const onScroll = () => {
        const r = st.getBoundingClientRect();
        scrollP = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
        wake();
      };
      addEventListener("scroll", onScroll, { passive: true });

      let rx = 0;
      let ry = 0;
      let sp = 0;
      const frame = () => {
        const t = now();
        const dt = Math.min(0.05, t - last || 0.016);
        last = t;
        // eased pointer + scroll
        rx += (py - rx) * 0.06;
        ry += (px - ry) * 0.06;
        sp += (scrollP - sp) * 0.12;
        const idle = reduce ? 0 : Math.sin(t * 0.6) * 0.04;
        rig.rotation.set(0.12 + sp * 0.55 + rx * 0.08, -0.42 + sp * 0.5 + ry * 0.16, 0.06 - sp * 0.06);
        rig.position.y = idle - sp * 0.4;
        const d = 14 * camDist * (1 - sp * 0.1);
        camera.position.set(0, d * 0.78, d * 0.63);
        camera.lookAt(0, -0.2, 0.15);

        // a ringing call sends rings out from the Call key and waves of light up the pad
        const ck = keys[keys.length - 1];
        if (ringing && t - lastRing > 0.9) {
          lastRing = t;
          ripple(ck.x, ck.z, t, 7, 1.6);
          for (const k of keys) k.waveAt = t + Math.hypot(k.x - ck.x, k.z - ck.z) * 0.09;
        }
        ck.mat.emissiveIntensity = 0.12 + (ringing ? 0.55 + Math.sin((t - callStart) * 6) * 0.25 : 0) + ck.glow * 0.6;

        for (const k of keys) {
          if (k.waveAt && t >= k.waveAt) {
            k.waveAt = 0;
            if (ringing) k.glow = Math.max(k.glow, 0.75);
          }
          const pressed = t - k.down < 0.13;
          k.hover += ((hovered === k ? 1 : 0) - k.hover) * 0.2;
          const target = (pressed ? -0.12 : 0) + k.hover * 0.04;
          k.mesh.position.y += (k.y + target - k.mesh.position.y) * (pressed ? 0.55 : 0.18);
          k.glow = Math.max(0, k.glow - dt * 1.6);
          if (k.id !== CALL) {
            tmp.copy(DIM).lerp(HOT, Math.max(k.glow, k.hover * 0.28));
            k.lab.color.copy(tmp);
            k.mat.emissive.setHex(0x6d2ee6);
            k.mat.emissiveIntensity = k.glow * 0.22;
          }
        }
        flash.intensity *= 0.9;

        for (const o of rings) {
          if (!o.r.visible) continue;
          const a = (t - o.t0) / o.life;
          if (a >= 1) {
            o.r.visible = false;
            continue;
          }
          const e = 1 - Math.pow(1 - a, 3);
          o.r.scale.setScalar(0.4 + e * o.size);
          o.m.opacity = (1 - a) * 0.85;
        }
        glow.material.opacity = 0.45 + (ringing ? 0.15 + Math.sin(t * 6) * 0.08 : 0) + Math.min(0.3, flash.intensity * 0.04);

        composer.render();
      };

      function wake() {
        awakeUntil = performance.now() + 2500;
        if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(loop);
      }
      function loop() {
        raf = 0;
        frame();
        const busy = ringing || !reduce || performance.now() < awakeUntil;
        if (busy && onScreen && !document.hidden) raf = requestAnimationFrame(loop);
      }
      const io = new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen) wake();
      });
      io.observe(el);
      const vis = () => !document.hidden && wake();
      document.addEventListener("visibilitychange", vis);
      onScroll();
      st.classList.add("ready");

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        removeEventListener("scroll", onScroll);
        document.removeEventListener("visibilitychange", vis);
        st.removeEventListener("pointermove", move);
        st.removeEventListener("pointerleave", leave);
        el.removeEventListener("pointerdown", downH);
        bin.forEach((o) => o.dispose());
        composer.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        api.current = null;
      };
    });

    return () => {
      disposed = true;
      clearTimers();
      cleanup();
    };
  }, [fire]);

  /* demo: dial a number once, ring, connect, then hand the keypad to the visitor */
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      demo.current = false;
      return;
    }
    let at = 1400;
    for (const ch of DEMO) {
      later(() => demo.current && fire(ch, false), at);
      at += 120 + Math.random() * 60;
    }
    later(() => demo.current && fire(CALL, false), at + 350);
    // hang up but leave the number on screen; the visitor's first key clears it
    later(() => {
      if (!demo.current) return;
      setS("idle");
      api.current?.hang();
    }, at + 5200);
    return clearTimers;
  }, [fire]);

  const label =
    status === "ringing" ? "180 Ringing · SIP INVITE sent" : status === "live" ? "200 OK · streaming to your agent" : digits ? "Press Enter or Call" : "Type a number or tap the keys";

  return (
    <div className={`kp${flat ? " flat" : ""}`} ref={stage}>
      <div className={`kp-lcd ${status}`} aria-live="polite">
        <span className="kp-num">
          <span className="cc">+91</span> {digits ? fmt(digits) : <span className="ph">80 •••• ••••</span>}
          <i className="caret" aria-hidden="true" />
        </span>
        <span className="kp-st">
          <i aria-hidden="true" />
          {label}
          {status === "live" && (
            <span className="kp-wave" aria-hidden="true">
              {Array.from({ length: 12 }, (_, j) => (
                <b key={j} style={{ ["--j" as string]: j }} />
              ))}
            </span>
          )}
        </span>
      </div>
      <div className="kp-gl" ref={host} aria-hidden="true" />
      {flat && (
        <div className="kp-flat" role="group" aria-label="Keypad">
          {KEYS.map(([d, s]) => (
            <button type="button" key={d} onClick={() => fire(d, true)}>
              {d}
              <small>{s}</small>
            </button>
          ))}
          <button type="button" className="call" onClick={() => fire(CALL, true)}>
            Call
          </button>
        </div>
      )}
      <p className="kp-hint" aria-hidden="true">
        <kbd>0</kbd>–<kbd>9</kbd> dial · <kbd>⏎</kbd> call · <kbd>esc</kbd> hang up
      </p>
    </div>
  );
}
