/* ---------- home: the four main products, as a dark bento of mini product views ---------- */
import Link from "next/link";
import type { CSSProperties } from "react";

const Arrow = () => <span aria-hidden="true">→</span>;

export function Features() {
  return (
    <section className="ft4" aria-labelledby="ft4-h">
      <div className="wrap">
        <div className="ft4-hd">
          <p className="tag">
            <i />
            The platform
          </p>
          <h2 className="hd h2" id="ft4-h">
            Every way your agent reaches a customer, <em>on one account.</em>
          </h2>
        </div>

        <div className="ft4-grid">
          {/* Phone numbers: tall card */}
          <Link className="ft4-c tall c-num" href="/products/phone-numbers/">
            <div className="ft4-t">
              <h3>Phone numbers</h3>
              <p>Local, national and toll-free Indian numbers with business KYC done online.</p>
            </div>
            <div className="ft4-v" aria-hidden="true">
              <div className="mk">
                <div className="mk-h">
                  <span className="pill">Numbers</span>
                  <span className="sl">/</span>
                  <span className="pill on">+91 80 XXXX 2290</span>
                </div>
                <div className="mk-r">
                  <span>Caller ID</span>
                  <b className="ok">Verified</b>
                </div>
                <div className="mk-r">
                  <span>Business KYC</span>
                  <b>Complete</b>
                </div>
                <div className="mk-r">
                  <span>Routed to</span>
                  <b>Vapi agent</b>
                </div>
                <div className="mk-r col">
                  <span>Cities</span>
                  <span className="chips">
                    {["DEL", "BOM", "BLR", "HYD", "MAA", "CCU", "PNQ"].map((c, i) => (
                      <i className={i < 4 ? "on" : undefined} key={c}>
                        {c}
                      </i>
                    ))}
                    <i>+ more</i>
                  </span>
                </div>
              </div>
            </div>
            <span className="ft4-go">
              Get a number <Arrow />
            </span>
          </Link>

          {/* SIP trunking: short card with a config and a log */}
          <Link className="ft4-c c-sip" href="/products/sip-trunking/">
            <div className="ft4-t">
              <h3>SIP trunking</h3>
              <p>Create trunks, manage credentials and IP access lists, and set channel limits.</p>
            </div>
            <div className="ft4-v two" aria-hidden="true">
              <pre className="term">
                <span className="dots">
                  <i />
                  <i />
                  <i />
                </span>
                {["trunk.created    agents-prod", "credentials      set", "ip_acl           2 ranges", "channels         30", "REGISTER         200 OK", " ", "test call        connected"].map((l, i) => (
                  <span className="tl" style={{ "--k": i } as CSSProperties} key={i}>
                    {l}
                  </span>
                ))}
                <span className="cur" />
              </pre>
              <pre className="cfg">{`trunk "agents-prod" {
  region      = "in-south"
  channels    = 30
  ip_acl      = [ … ]
  fallback    = "carrier-2"
}`}</pre>
            </div>
            <span className="ft4-go">
              Create a trunk <Arrow />
            </span>
          </Link>

          {/* SMS & RCS: short card */}
          <Link className="ft4-c c-sms" href="/products/sms-rcs/">
            <div className="ft4-v" aria-hidden="true">
              <div className="mk sms">
                <div className="mk-r">
                  <span>DLT template</span>
                  <b className="ok">Approved</b>
                </div>
                <div className="mk-r">
                  <span>SMS</span>
                  <b>Delivered</b>
                </div>
                <div className="mk-r">
                  <span>RCS</span>
                  <b>Read</b>
                </div>
              </div>
              <div className="step" />
            </div>
            <div className="ft4-t">
              <h3>SMS &amp; RCS</h3>
              <p>Send a DLT-ready confirmation or reminder the moment a call ends.</p>
            </div>
            <span className="ft4-go">
              Explore SMS &amp; RCS <Arrow />
            </span>
          </Link>

          {/* WhatsApp: tall card with a chat */}
          <Link className="ft4-c tall c-wa" href="/products/whatsapp/">
            <div className="ft4-v" aria-hidden="true">
              <div className="wa">
                <div className="wa-h">
                  <span className="av" />
                  <span>
                    <b>Acme Finance</b>
                    <small>Business account</small>
                  </span>
                </div>
                <p className="wa-m">Hi Rahul, thanks for your time on the call. Here is the payment link for your EMI of ₹4,250.</p>
                <p className="wa-m link">
                  <b>Pay ₹4,250</b>
                  <small>pay.acme.example</small>
                </p>
                <p className="wa-m me">Paid. Thank you!</p>
                <span className="wa-s">Sent after the call · Delivered · Read</span>
              </div>
            </div>
            <div className="ft4-t">
              <h3>WhatsApp</h3>
              <p>Follow up every AI call with a summary, a confirmation or a payment link.</p>
            </div>
            <span className="ft4-go">
              See WhatsApp <Arrow />
            </span>
          </Link>

          {/* WebRTC: wide card, a call button inside a web page */}
          <Link className="ft4-c wide c-rtc" href="/products/webrtc/">
            <div className="ft4-t">
              <h3>WebRTC</h3>
              <p>Put your agent behind a call button on your website or app. Customers talk from the browser, with no phone number needed.</p>
              <span className="ft4-go">
                Explore WebRTC <Arrow />
              </span>
            </div>
            <div className="ft4-v" aria-hidden="true">
              <div className="rtc">
                <div className="rtc-bar">
                  <span className="dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="url">acme.example/support</span>
                </div>
                <div className="rtc-body">
                  <div className="rtc-pg">
                    <b />
                    <i />
                    <i />
                    <i className="s" />
                  </div>
                  <div className="rtc-w">
                    <div className="rtc-h">
                      <span className="live">In call · browser</span>
                      <span className="tm">00:42</span>
                    </div>
                    <div className="rtc-wave">
                      {Array.from({ length: 28 }, (_, i) => (
                        <i style={{ animationDelay: `${(i % 7) * -0.13}s` }} key={i} />
                      ))}
                    </div>
                    <p>Riya, Acme support agent</p>
                    <div className="rtc-btn">
                      <span>Mute</span>
                      <span className="end">End call</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <span className="ft4-go m">
              Explore WebRTC <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
