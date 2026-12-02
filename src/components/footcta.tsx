"use client";
/* ---------- footer call to action: dark, centred, a dot-matrix headline that decodes into place,
   a short line and a work-email field under a slow moving glow ---------- */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { APP } from "@/content/site";
import { prefersReduced } from "@/lib/dom";

const LINES = ["Your agent is ready.", "Give it a line."];
const GLYPHS = "0123456789+#*·:/";

export function FootCta() {
  const [text, setText] = useState(LINES);
  const [hint, setHint] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  /* decode the headline once it scrolls into view */
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      const total = 1400;
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / total);
        setText(
          LINES.map((l, li) =>
            l
              .split("")
              .map((ch, i) => {
                if (ch === " ") return " ";
                const at = (i / l.length) * 0.7 + li * 0.15;
                return p >= at + 0.15 ? ch : p >= at ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : " ";
              })
              .join(""),
          ),
        );
        if (p < 1) raf = requestAnimationFrame(tick);
        else setText(LINES);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const em = e.currentTarget.elements.namedItem("email") as HTMLInputElement;
    if (!em.value || !em.checkValidity()) {
      setHint("Enter a valid work email.");
      em.focus();
      return;
    }
    setHint("");
    location.href = `${APP}${APP.includes("?") ? "&" : "?"}email=${encodeURIComponent(em.value)}`;
  };

  return (
    <div className="fc2" ref={ref}>
      <span className="fc2-glow" aria-hidden="true" />
      <span className="fc2-glow g2" aria-hidden="true" />
      <p className="tag">
        <i />
        Start in minutes
      </p>
      <h2 className="fc2-h" aria-label={LINES.join(" ")}>
        {text.map((l, i) => (
          <span aria-hidden="true" key={i}>
            {l}
          </span>
        ))}
      </h2>
      <p className="fc2-s">
        Get a number, connect your agent and take your first call today.
        <br />
        Enter your work email to start free, with no lock-in.
      </p>
      <form className="fc2-f" noValidate onSubmit={submit}>
        <input type="email" name="email" placeholder="you@company.com" aria-label="Work email" autoComplete="email" required />
        <button className="kbtn" type="submit">
          Start free
        </button>
      </form>
      <p className="fc2-hint" aria-live="polite">
        {hint || (
          <>
            Prefer a walkthrough? <a href="/contact/">Talk to us</a>
          </>
        )}
      </p>
    </div>
  );
}
