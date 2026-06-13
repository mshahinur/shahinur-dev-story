import { useEffect } from "react";
import Svg from "./scene.svg";
import BuildingSvg from "../images/building.svg";

import sceneTransitions1 from "./transitions";
// import "../images/albinotonnina.com.mp4";
import { getTransitionElements } from "./transition-utilities";
import onTick from "./tickFunction";

const getTicker = (observer) => {
  document
    .querySelectorAll("[data-scene-placeholder]")
    .forEach((placeholder) => {
      observer.observe(placeholder);
    });
};

const createThreshold = (height) => {
  const count = Math.ceil(height / 1);
  const thresholds = [];
  const ratio = 1 / count;
  for (let i = 0; i < count; i += 1) {
    thresholds.push(i * ratio);
  }
  return thresholds;
};

// Font family to weight mapping
const FONT_WEIGHT_MAP = {
  "Roboto-Thin": "100",
  "Roboto-Light": "300",
  "Roboto-Regular": "400",
  "Roboto-Black": "900",
};

// Button configurations
const BUTTON_CONFIGS = {
  contactsbutton: {
    url: "https://www.linkedin.com/in/srchowdhury313/",
    type: "link",
  },
  githubbutton: {
    url: "https://wa.me/8801690070097",
    type: "link",
  },
  emailbutton: {
    type: "email",
    user: "shahinur.rahman.ch",
    domain: "gmail.com",
  },
};

// eslint-disable-next-line react/prop-types
export default function Scene({ width = 0, height = 0, isPortrait = false }) {
  // Font replacement effect
  useEffect(() => {
    const replaceFonts = () => {
      const textElements = document.querySelectorAll("text, tspan");
      textElements.forEach((element) => {
        const fontFamily = element.getAttribute("font-family");
        if (fontFamily) {
          // Use the font weight mapping
          const fontEntries = Object.keys(FONT_WEIGHT_MAP);
          const matchedFont = fontEntries.find((font) =>
            fontFamily.includes(font)
          );
          if (matchedFont) {
            element.setAttribute("font-weight", FONT_WEIGHT_MAP[matchedFont]);
            element.removeAttribute("font-family");
          }
        }
      });
    };

    // Run font replacement after component mounts
    const timeoutId = setTimeout(replaceFonts, 0);

    return () => clearTimeout(timeoutId);
  }, []);

  // Bangladesh scene — overlay at z-index 101, above the main SVG (100).
  // RAF-throttled + cached elements to prevent scroll lag.
  useEffect(() => {
    const RISE_END = 250;
    const FADE_START = 650;
    const FADE_END = 800;

    let overlayEl, buildingsEl, moonGroupEl, hintEl;
    let rafPending = false;

    const update = () => {
      rafPending = false;
      const scroll = window.pageYOffset;

      const opacity =
        scroll >= FADE_END
          ? 0
          : scroll <= FADE_START
            ? 1
            : 1 - (scroll - FADE_START) / (FADE_END - FADE_START);

      const riseProgress = Math.min(1, scroll / RISE_END);
      const moonScale = Math.max(1, 1.3 - riseProgress * 0.3);

      if (overlayEl) {
        overlayEl.style.opacity = opacity;
        overlayEl.style.display = opacity === 0 ? "none" : "";
      }
      if (buildingsEl)
        buildingsEl.style.transform = `translateY(${(1 - riseProgress) * 100}%)`;
      if (moonGroupEl)
        moonGroupEl.style.transform = `scale(${moonScale})`;
      if (hintEl) {
        if (scroll >= 60) {
          hintEl.style.display = "none";
        } else {
          hintEl.style.display = "";
          hintEl.style.opacity = 1 - scroll / 60;
        }
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(() => {
      overlayEl = document.getElementById("bangladesh-fullbg");
      buildingsEl = document.getElementById("bangladesh-buildings-wrapper");
      moonGroupEl = document.getElementById("bangladesh-moon-group");
      hintEl = document.getElementById("bangladesh-scroll-hint");
      update();
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Intersection observer effect
  useEffect(() => {
    const transitionsData = sceneTransitions1.transitions(isPortrait);
    const transitionElements = getTransitionElements(transitionsData);

    const observer = new IntersectionObserver(
      onTick.bind(null, transitionsData, transitionElements),
      {
        threshold: createThreshold(
          sceneTransitions1.duration + window.innerHeight
        ),
      }
    );

    getTicker(observer);

    // Handle fast scroll events to ensure animations don't skip frames
    const handleFastScroll = () => {
      // Force a tick update for fast scroll positions
      onTick(transitionsData, transitionElements, []);
    };

    window.addEventListener("fastScroll", handleFastScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("fastScroll", handleFastScroll);
    };
  }, [isPortrait]);

  // Button event handlers effect
  useEffect(() => {
    const eventHandlers = [];

    // Setup button event listeners
    const buttonKeys = Object.keys(BUTTON_CONFIGS);
    buttonKeys.forEach((buttonId) => {
      const config = BUTTON_CONFIGS[buttonId];
      const button = document.querySelector(`#${buttonId}`);
      if (button) {
        const handleClick = () => {
          if (config.type === "email") {
            const email = `${config.user}@${config.domain}`;
            window.open(`mailto:${email}`);
          } else {
            window.open(config.url);
          }
        };

        button.addEventListener("click", handleClick);
        eventHandlers.push({ button, handleClick });
      }
    });

    // Cleanup function
    return () => {
      eventHandlers.forEach(({ button, handleClick }) => {
        button.removeEventListener("click", handleClick);
      });
    };
  }, []);

  return (
    <>
      {/* Bangladesh overlay at z-index 101 — above the main SVG (100) so desk scene is hidden */}
      <div
        id="bangladesh-fullbg"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 101,
          background: "#060e1f",
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {/* City buildings — hidden below viewport at load, rises as user scrolls */}
        <div
          id="bangladesh-buildings-wrapper"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            transform: "translateY(100%)",
            willChange: "transform",
            background:
              "linear-gradient(to bottom, #060e1f 0%, #0c2040 50%, #0e2847 100%)",
          }}
        >
          <BuildingSvg
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              mixBlendMode: "multiply",
            }}
          />
          {/* Cyan atmospheric glow at the city base */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "40%",
              background:
                "linear-gradient(to top, rgba(0,198,255,0.18) 0%, rgba(0,120,200,0.06) 60%, transparent 100%)",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Stars and moon */}
        <svg
          viewBox="496 -368 1024 768"
          preserveAspectRatio="xMidYMid meet"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          <g fill="#ffffff">
            {/* Original stars */}
            <circle cx="540" cy="-300" r="1.2" opacity="0.9" />
            <circle cx="590" cy="-340" r="0.8" opacity="0.7" />
            <circle cx="630" cy="-260" r="1.5" opacity="0.8" />
            <circle cx="668" cy="-350" r="0.9" opacity="0.6" />
            <circle cx="710" cy="-300" r="1.1" opacity="0.9" />
            <circle cx="755" cy="-355" r="0.7" opacity="0.5" />
            <circle cx="808" cy="-320" r="1.3" opacity="0.8" />
            <circle cx="848" cy="-270" r="0.9" opacity="0.7" />
            <circle cx="905" cy="-345" r="1.0" opacity="0.6" />
            <circle cx="958" cy="-285" r="0.8" opacity="0.9" />
            <circle cx="1068" cy="-355" r="1.4" opacity="0.7" />
            <circle cx="1145" cy="-305" r="0.9" opacity="0.8" />
            <circle cx="1205" cy="-268" r="1.1" opacity="0.6" />
            <circle cx="1265" cy="-345" r="0.7" opacity="0.9" />
            <circle cx="1328" cy="-295" r="1.3" opacity="0.7" />
            <circle cx="1405" cy="-325" r="0.8" opacity="0.5" />
            <circle cx="1455" cy="-275" r="1.0" opacity="0.8" />
            <circle cx="1495" cy="-348" r="1.2" opacity="0.6" />
            <circle cx="522" cy="-210" r="0.8" opacity="0.5" />
            <circle cx="1485" cy="-215" r="0.9" opacity="0.6" />
            {/* Extra stars for denser sky */}
            <circle cx="560" cy="-180" r="0.7" opacity="0.5" />
            <circle cx="600" cy="-120" r="1.0" opacity="0.6" />
            <circle cx="650" cy="-155" r="0.6" opacity="0.4" />
            <circle cx="700" cy="-230" r="0.8" opacity="0.7" />
            <circle cx="730" cy="-130" r="1.1" opacity="0.5" />
            <circle cx="770" cy="-190" r="0.6" opacity="0.6" />
            <circle cx="820" cy="-100" r="0.9" opacity="0.4" />
            <circle cx="870" cy="-165" r="0.7" opacity="0.7" />
            <circle cx="915" cy="-90" r="1.2" opacity="0.5" />
            <circle cx="960" cy="-145" r="0.6" opacity="0.6" />
            <circle cx="1000" cy="-230" r="0.8" opacity="0.8" />
            <circle cx="1040" cy="-175" r="1.0" opacity="0.5" />
            <circle cx="1090" cy="-110" r="0.7" opacity="0.6" />
            <circle cx="1130" cy="-240" r="0.6" opacity="0.7" />
            <circle cx="1175" cy="-155" r="1.1" opacity="0.5" />
            <circle cx="1220" cy="-90" r="0.8" opacity="0.6" />
            <circle cx="1250" cy="-200" r="0.6" opacity="0.8" />
            <circle cx="1290" cy="-130" r="1.0" opacity="0.5" />
            <circle cx="1340" cy="-165" r="0.7" opacity="0.6" />
            <circle cx="1370" cy="-100" r="0.9" opacity="0.4" />
            <circle cx="1430" cy="-180" r="0.6" opacity="0.7" />
            <circle cx="1470" cy="-120" r="1.1" opacity="0.5" />
            <circle cx="1510" cy="-200" r="0.7" opacity="0.6" />
            <circle cx="505" cy="-280" r="1.0" opacity="0.7" />
            <circle cx="497" cy="-155" r="0.8" opacity="0.5" />
          </g>
          <g
            id="bangladesh-moon-group"
            style={{ transformBox: "fill-box", transformOrigin: "center", willChange: "transform" }}
          >
            <circle cx="1380" cy="-245" r="46" fill="#ede8d8" />
            <circle cx="1406" cy="-259" r="39" fill="#060e1f" />
          </g>
        </svg>

        {/* Scroll hint — first screen only, gone by scroll=60px */}
        <div
          id="bangladesh-scroll-hint"
          className="bangladesh-hint"
          style={{
            position: "absolute",
            top: "58%",
            left: "50%",
            transform: "translateX(-50%)",
            padding: "14px 36px",
            border: "1px solid rgba(0,198,255,0.55)",
            borderRadius: "6px",
            background: "rgba(0,198,255,0.07)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            boxShadow:
              "0 0 28px rgba(0,198,255,0.12), inset 0 0 16px rgba(0,198,255,0.04)",
            color: "#ffffff",
            fontSize: "20px",
            fontFamily: "'Roboto', sans-serif",
            fontWeight: "300",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            textAlign: "center",
            pointerEvents: "none",
            textShadow: "0 0 20px rgba(0,198,255,0.5)",
          }}
        >
          scroll slowly to experience ↓
        </div>
      </div>
      <Svg width={width} height={height} />
    </>
  );
}
