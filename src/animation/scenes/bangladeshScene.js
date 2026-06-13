/**
 * BANGLADESH SCENE ANIMATIONS
 *
 * The Bangladesh overlay (stars/moon/minar/buildings) is a z-index:101 div
 * rendered in index.js — it sits above the main SVG (z-index:100) so the
 * desk scene is fully hidden during the Bangladesh phase.
 *
 * Scroll control and minar fade-in are handled by the direct scroll handler
 * in index.js. This module only manages the original SVG's scrollhint element.
 */

const createBangladeshScene = (SCENE_TIMING, display, appearAt) => {
  return [
    // Keep "a website to scroll down slowly." hidden until Bangladesh ends
    ["scrollhint", { 0: { opacity: 0 }, 650: { opacity: 0 }, 780: { opacity: 1 } }],
  ];
};

export default createBangladeshScene;
