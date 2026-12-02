/* ---------- home: integrations as a hub. Your agent platforms and voice stack on the left, a steel
   TryVox phone layer in the middle, channels and developer tools on the right; signals run along the rails. ---------- */
import Link from "next/link";
import { IG } from "@/content/site";
import { BrandLogo } from "./BrandLogo";
import { LogoMark } from "./ui";

function Group({ name, ids, side }: { name: string; ids: string[]; side: "l" | "r" }) {
  return (
    <div className={`hb-g ${side}`}>
      <span className="hb-k">{name}</span>
      <ul>
        {ids.map((id) => (
          <li key={id}>
            <BrandLogo id={id} size={20} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function IntegrationHub() {
  const [a, b, c, d] = IG;
  return (
    <section className="hb wrap" id="integrations" aria-labelledby="hb-h">
      <div className="hb-hd">
        <p className="tag">
          <i />
          Integrations
        </p>
        <h2 className="hd h2" id="hb-h">
          Connect with everything <em>you already run.</em>
        </h2>
        <p className="sub">Your agent platform, your voice stack and your channels meet on one phone layer.</p>
      </div>
      <div className="hb-map">
        <div className="hb-side">
          <Group name={a[0]} ids={a[1]} side="l" />
          <Group name={b[0]} ids={b[1]} side="l" />
        </div>
        <div className="hb-mid" aria-hidden="true">
          <span className="rail l">
            <i />
            <i />
            <i />
          </span>
          <div className="hb-core">
            {["tl", "tr", "bl", "br"].map((k) => (
              <i className={`bolt ${k}`} key={k} />
            ))}
            <span className="hb-mark">
              <LogoMark />
            </span>
            <b>TryVox</b>
            <small>Phone layer</small>
            <span className="hb-led">
              <i />
              Live
            </span>
          </div>
          <span className="rail r">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="hb-side">
          <Group name={c[0]} ids={c[1]} side="r" />
          <Group name={d[0]} ids={d[1]} side="r" />
        </div>
      </div>
      <Link className="hb-go" href="/integrations/">
        See all integrations <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
