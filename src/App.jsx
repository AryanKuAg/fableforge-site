import { useEffect, useRef, useState } from "react";

const navItems = ["Showcase", "Features", "Pricing"];

function DotIcon() {
  return (
    <span aria-hidden="true" className="dot-icon grid shrink-0 grid-cols-5 place-content-center">
      {Array.from({ length: 20 }, (_, index) => (
        <i key={index} className="rounded-full bg-white" />
      ))}
    </span>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    let revealTimer;
    const fallbackTimer = window.setTimeout(() => setReady(true), 2200);
    const reveal = () => {
      window.clearTimeout(revealTimer);
      revealTimer = window.setTimeout(() => setReady(true), 350);
    };

    if (video?.readyState >= 3) reveal();
    else video?.addEventListener("canplay", reveal, { once: true });
    video?.play().catch(() => {});

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(fallbackTimer);
      video?.removeEventListener("canplay", reveal);
    };
  }, []);

  const blockMissingAnchor = (event) => event.preventDefault();

  return (
    <>
      <div
        aria-hidden="true"
        className={`loader fixed inset-0 z-[100] grid place-content-center gap-4 text-[#fffefb] ${ready ? "loader--hidden" : ""}`}
      >
        <div className="loader-brand font-sans-site font-bold" style={{ fontFamily: '"DM Sans", sans-serif' }}>FableForge</div>
        <div className="h-0.5 w-full overflow-hidden bg-white/15">
          <span className="loader-line block h-full w-full origin-left bg-[#fffefb]" />
        </div>
      </div>

      <main>
        <section className="hero relative isolate min-h-screen overflow-hidden" aria-label="FableForge introduction">
          <video
            ref={videoRef}
            className={`hero-video absolute inset-0 -z-[4] h-full w-full object-cover ${ready ? "hero-video--ready" : ""}`}
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          >
            <source src="/assets/hero.mp4" type="video/mp4" />
          </video>

          <div aria-hidden="true" className={`hero-veil absolute inset-0 -z-[3] ${ready ? "opacity-100" : "opacity-0"}`} />
          <div aria-hidden="true" className="hero-grain absolute inset-0 -z-[2] opacity-[0.13] mix-blend-soft-light" />

          <header className="site-header absolute z-[5] flex items-center">
            <a
              className={`brand font-sans-site font-bold ${ready ? "enter-ready enter-delay-1" : "enter-before"}`}
              style={{ fontFamily: '"DM Sans", sans-serif' }}
              href="#"
              aria-label="FableForge home"
            >
              FableForge
            </a>

            <nav
              className={`main-nav flex items-center ${ready ? "enter-ready enter-delay-2" : "enter-before"}`}
              aria-label="Main navigation"
            >
              {navItems.map((item, index) => (
                <span key={item} className="contents">
                  <a className="nav-link relative" href={`#${item.toLowerCase()}`} onClick={blockMissingAnchor}>
                    {item}
                  </a>
                  {index < navItems.length - 1 && <span className="opacity-35">·</span>}
                </span>
              ))}
            </nav>

            <a
              className={`demo-button ml-auto grid place-items-center backdrop-blur-xl ${ready ? "enter-ready enter-delay-3" : "enter-before"}`}
              href="mailto:hello@fableforge.studio"
            >
              Book a Demo
            </a>
          </header>

          <div className="hero-content absolute z-[2]">
            <p className={`eyebrow flex items-center whitespace-nowrap ${ready ? "enter-ready eyebrow-delay" : "enter-before"}`}>
              <span aria-hidden="true" className="font-sans">♥</span>
              <span>Characters you can <em>almost</em> touch.</span>
            </p>

            <h1 className="font-mono-site m-0 font-bold text-white uppercase">
              {["Bring your", "imagination", "to life"].map((line, index) => (
                <span key={line} className="block overflow-hidden pr-[0.12em]">
                  <span
                    className={`headline-inner block ${ready ? "translate-y-0" : "translate-y-[110%]"}`}
                    style={{ transitionDelay: `${1080 + index * 120}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <aside className={`hero-aside absolute z-[2] ${ready ? "enter-ready aside-delay" : "enter-before"}`}>
            <p>
              Create adorable 3D characters, direct funny little scenes, and generate surreal animations in seconds.
            </p>

            <a className="create-button group relative grid items-center" href="#showcase" onClick={blockMissingAnchor}>
              <DotIcon />
              <span>Start Creating</span>
              <span aria-hidden="true" className="button-arrow absolute opacity-0 transition group-hover:opacity-100">↗</span>
            </a>
          </aside>

          <button
            type="button"
            className="hidden"
            aria-label={muted ? "Unmute background video" : "Mute background video"}
            aria-pressed={!muted}
            onClick={() => setMuted((value) => !value)}
          >
            Toggle sound
          </button>
        </section>
      </main>
    </>
  );
}
