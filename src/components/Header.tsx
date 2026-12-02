"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { APP, DOCS, PRODUCTS, SOLUTIONS } from "@/content/site";
import { Icon, LogoFull } from "./ui";

const Chev = () => (
  <svg className="chev" viewBox="0 0 10 10" aria-hidden="true">
    <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);
const RChev = () => (
  <svg className="rch" viewBox="0 0 10 10" aria-hidden="true">
    <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/* products grouped the way buyers look for them */
const PGROUPS: [string, string, string[]][] = [
  ["Voice", "wave", ["phone-numbers", "sip-trunking", "voice-api", "webrtc"]],
  ["Messaging", "chat", ["sms-rcs", "whatsapp"]],
];
const bySlug = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));
const NAMES: Record<string, string> = {};

const RESOURCES: [string, string, string, string][] = [
  ["Documentation", "doc", `${DOCS}/`, "Guides, API reference and quickstarts."],
  ["FAQs", "chat", "/#faq", "Answers to what teams ask first."],
  ["Developer Hub", "code", "/developers/", "SDKs, webhooks and sample code."],
  ["About us", "users", "/about/", "Who we are and why we build TryVox."],
];

function MItem({ href, icon, name, desc, close }: { href: string; icon: string; name: string; desc: string; close: () => void }) {
  const inner = (
    <>
      <span className="m2-i">
        <Icon name={icon} bare />
      </span>
      <span className="m2-t">
        <b>{name}</b>
        <span>{desc}</span>
      </span>
    </>
  );
  return href.startsWith("/") ? (
    <Link className="m2-a" href={href} onClick={close}>
      {inner}
    </Link>
  ) : (
    <a className="m2-a" href={href} onClick={close}>
      {inner}
    </a>
  );
}

function toggleTheme(e: MouseEvent<HTMLButtonElement>) {
  const root = document.documentElement;
  const dark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const next = dark ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("tv-theme", next);
    } catch {}
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc
      .startViewTransition(apply)
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
  } else apply();
}

function Mega({ id, label, open, setOpen, children }: { id: string; label: string; open: string | null; setOpen: (v: string | null) => void; children: React.ReactNode }) {
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isOpen = open === id;
  return (
    <li
      className={`has-mega${isOpen ? " open" : ""}`}
      onMouseEnter={() => {
        clearTimeout(t.current);
        setOpen(id);
      }}
      onMouseLeave={() => {
        t.current = setTimeout(() => setOpen(null), 140);
      }}
    >
      <button className="nl" aria-expanded={isOpen} aria-controls={`mega-${id}`} onClick={() => setOpen(isOpen ? null : id)}>
        {label} <Chev />
      </button>
      {children}
    </li>
  );
}

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  // full-width and transparent at the top of the page; a contained, bracket-framed bar once the page scrolls
  useEffect(() => {
    const on = () => setScrolled(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(null);
    setSheet(false);
  }, [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", sheet);
    if (!sheet) setAcc(null);
  }, [sheet]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setSheet(false);
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  return (
    <>
      <header className={`hdr${scrolled ? " is-s" : ""}`} id="hdr">
        <div className="hdr-in">
          <Link className="logo" href="/" aria-label="TryVox home">
            <LogoFull />
          </Link>
          <nav aria-label="Main" style={{ display: "contents" }}>
            <ul className="nav">
              <Mega id="p" label="Products" open={open} setOpen={setOpen}>
                <div className="mega m2 m2-p" id="mega-p">
                  {["tl", "tr", "bl", "br"].map((k) => (
                    <i className={`bolt ${k}`} aria-hidden="true" key={k} />
                  ))}
                  {PGROUPS.map(([g, gi, slugs]) => (
                    <div className="m2-col" key={g}>
                      <p className="m2-g">
                        <span className="m2-gi">
                          <Icon name={gi} bare />
                        </span>
                        {g}
                      </p>
                      {slugs.map((sl) => {
                        const p = bySlug[sl];
                        return <MItem key={sl} href={`/products/${sl}/`} icon={p.icon} name={NAMES[sl] || p.name} desc={p.desc} close={() => setOpen(null)} />;
                      })}
                    </div>
                  ))}
                </div>
              </Mega>
              <Mega id="s" label="Solutions" open={open} setOpen={setOpen}>
                <div className="mega m2 m2-s" id="mega-s">
                  {["tl", "tr", "bl", "br"].map((k) => (
                    <i className={`bolt ${k}`} aria-hidden="true" key={k} />
                  ))}
                  <p className="m2-g wide">
                    <span className="m2-gi">
                      <Icon name="users" bare />
                    </span>
                    By industry
                  </p>
                  {SOLUTIONS.map((x) => (
                    <MItem key={x.slug} href={`/solutions/${x.slug}/`} icon={x.icon} name={x.name} desc={x.desc} close={() => setOpen(null)} />
                  ))}
                </div>
              </Mega>
              <li>
                <Link className="nl" href="/integrations/">Integrations</Link>
              </li>
              <li>
                <Link className="nl" href="/pricing/">Pricing</Link>
              </li>
              <Mega id="r" label="Resources" open={open} setOpen={setOpen}>
                <div className="mega m2 m2-r" id="mega-r">
                  {["tl", "tr", "bl", "br"].map((k) => (
                    <i className={`bolt ${k}`} aria-hidden="true" key={k} />
                  ))}
                  {RESOURCES.map(([n, ic, h, d]) => (
                    <MItem key={n} href={h} icon={ic} name={n} desc={d} close={() => setOpen(null)} />
                  ))}
                </div>
              </Mega>
            </ul>
          </nav>
          <div className="hdr-r">
            <button className="theme-t" id="themeT" aria-label="Switch light or dark theme" onClick={toggleTheme}>
              <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
              </svg>
              <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" />
              </svg>
            </button>
            <a className="signin" href={APP}>Sign in</a>
            <a className="kbtn" href={APP}>Start free</a>
            <button className="burger" id="burger" aria-label={sheet ? "Close menu" : "Open menu"} aria-expanded={sheet} aria-controls="sheet" onClick={() => setSheet(!sheet)}>
              <span />
            </button>
          </div>
        </div>
      </header>
      <nav className="sheet" id="sheet" aria-label="Mobile" aria-hidden={!sheet}>
        {(() => {
          type It = { href: string; icon: string; name: string };
          const P: [string | null, It[]][] = PGROUPS.map(([g, , slugs]) => [g, slugs.map((sl) => ({ href: `/products/${sl}/`, icon: bySlug[sl].icon, name: bySlug[sl].name }))]);
          const S: [string | null, It[]][] = [[null, SOLUTIONS.map((x) => ({ href: `/solutions/${x.slug}/`, icon: x.icon, name: x.name }))]];
          const R: [string | null, It[]][] = [[null, RESOURCES.map(([n, ic, h]) => ({ href: h, icon: ic, name: n }))]];
          const acc1 = (id: string, label: string, groups: [string | null, It[]][]) => (
            <div className={`sh-g${acc === id ? " open" : ""}`} key={id}>
              <button type="button" className="sh-row" aria-expanded={acc === id} aria-controls={`sh-${id}`} onClick={() => setAcc(acc === id ? null : id)}>
                {label}
                <Chev />
              </button>
              <div className="sh-list" id={`sh-${id}`}>
                <div>
                  {groups.map(([g, items], gi) => (
                    <div className="sh-grp" key={gi}>
                      {g && <p className="sh-gh">{g}</p>}
                      {items.map((it) => (
                        <Link href={it.href} key={it.href} className="sh-item" onClick={() => setSheet(false)}>
                          <span className="sh-i">
                            <Icon name={it.icon} bare />
                          </span>
                          {it.name}
                          <RChev />
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
          const row = (t: string, h: string) => (
            <Link href={h} key={h} className="sh-row" onClick={() => setSheet(false)}>
              {t}
            </Link>
          );
          return [acc1("p", "Products", P), acc1("s", "Solutions", S), row("Integrations", "/integrations/"), row("Pricing", "/pricing/"), acc1("r", "Resources", R), row("Contact", "/contact/")];
        })()}
        <div className="sh-foot">
          <a className="obtn" href={APP}>Sign in</a>
          <button className="theme-t" type="button" aria-label="Switch light or dark theme" onClick={toggleTheme}>
            <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
            </svg>
            <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" />
            </svg>
          </button>
        </div>
      </nav>
    </>
  );
}
