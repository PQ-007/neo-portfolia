"use client";

import { useEffect, useState } from "react";

type Font = "serif" | "mono";
type Density = "comfortable" | "compact";
type Tweaks = { accent: string | null; font: Font; density: Density };

const DEFAULTS: Tweaks = { accent: null, font: "serif", density: "comfortable" };
const SERIF_STACK = "var(--font-playfair), 'Playfair Display', Georgia, serif";
const MONO_STACK = "var(--font-dmmono), 'DM Mono', monospace";

function applyTweaks(t: Tweaks) {
  const root = document.documentElement;
  if (t.accent) {
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--accent-soft", `${t.accent}22`);
  } else {
    // fall back to the theme tokens
    root.style.removeProperty("--accent");
    root.style.removeProperty("--accent-soft");
  }
  root.style.setProperty("--serif", t.font === "serif" ? SERIF_STACK : MONO_STACK);
  root.classList.toggle("density-compact", t.density === "compact");
}

export default function TweaksPanel() {
  const [open, setOpen] = useState(false);
  const [tweaks, setTweaks] = useState<Tweaks>(DEFAULTS);

  // load persisted tweaks once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("rfm-tweaks");
      if (raw) {
        const parsed = { ...DEFAULTS, ...JSON.parse(raw) } as Tweaks;
        setTweaks(parsed);
        applyTweaks(parsed);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const update = (patch: Partial<Tweaks>) => {
    setTweaks((prev) => {
      const next = { ...prev, ...patch };
      applyTweaks(next);
      try {
        localStorage.setItem("rfm-tweaks", JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const reset = () => {
    applyTweaks(DEFAULTS);
    setTweaks(DEFAULTS);
    try {
      localStorage.removeItem("rfm-tweaks");
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <button
        className="twk-fab"
        onClick={() => setOpen((o) => !o)}
        title="Tweaks"
        aria-label="Open tweaks panel"
      >
        ✦
      </button>

      {open && (
        <div className="twk-panel" role="dialog" aria-label="Tweaks">
          <div className="twk-hd">
            <b>Tweaks</b>
            <button className="twk-x" onClick={() => setOpen(false)} aria-label="Close">
              ✕
            </button>
          </div>
          <div className="twk-body">
            <div>
              <div className="twk-sec-title">Colors</div>
              <div className="twk-row">
                <span className="twk-label">Accent</span>
                <input
                  type="color"
                  className="twk-color"
                  value={tweaks.accent ?? "#2563eb"}
                  onChange={(e) => update({ accent: e.target.value })}
                />
              </div>
            </div>

            <div>
              <div className="twk-sec-title">Typography</div>
              <div className="twk-row">
                <span className="twk-label">Heading</span>
                <div className="twk-seg">
                  {(["serif", "mono"] as Font[]).map((f) => (
                    <button
                      key={f}
                      className={tweaks.font === f ? "on" : ""}
                      onClick={() => update({ font: f })}
                    >
                      {f === "serif" ? "Serif" : "Mono"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="twk-sec-title">Layout</div>
              <div className="twk-row">
                <span className="twk-label">Density</span>
                <div className="twk-seg">
                  {(["comfortable", "compact"] as Density[]).map((d) => (
                    <button
                      key={d}
                      className={tweaks.density === d ? "on" : ""}
                      onClick={() => update({ density: d })}
                    >
                      {d === "comfortable" ? "Comfy" : "Compact"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button className="twk-reset" onClick={reset}>
              ↺ Reset to defaults
            </button>
          </div>
        </div>
      )}
    </>
  );
}
