/**
 * GRIND SCENE ANIMATIONS
 *
 * The struggle before the breakthrough. No clients. No replies.
 * A dark atmospheric scene between freelance and company phases.
 *
 * TIME: 1200ms - 1600ms
 * ELEMENTS: dark overlay, rain, laptop screen with empty inbox,
 *           sequential narrative messages
 */

const createGrindSceneAnimations = (SCENE_TIMING, display, appearAt) => {
  const {
    grind: [grindStart, grindEnd],
  } = SCENE_TIMING;

  const sceneDuration = grindEnd - grindStart;
  const msgSlot = sceneDuration / 5;

  return [
    // Scene container
    ["grindscene", display(grindStart, 20, grindEnd, 20)],

    // Dark atmosphere overlay — fades in fast, lingers, fades out
    [
      "grindoverlay",
      {
        0: { opacity: 0 },
        [grindStart]: { opacity: 0 },
        [grindStart + 30]: { opacity: 0.88 },
        [grindEnd - 30]: { opacity: 0.88 },
        [grindEnd]: { opacity: 0 },
      },
    ],

    // Rain — appears with the dark overlay
    ["grindrain", display(grindStart + 10, 25, grindEnd - 10, 25)],

    // Laptop screen with empty inbox
    ["grindscreen", display(grindStart + 25, 20, grindEnd - 25, 20)],

    // Sequential narrative messages — one at a time
    [
      "grindmsg1",
      display(
        grindStart + 40,
        15,
        grindStart + msgSlot,
        15
      ),
    ],
    [
      "grindmsg2",
      display(
        grindStart + msgSlot + 5,
        15,
        grindStart + msgSlot * 2,
        15
      ),
    ],
    [
      "grindmsg3",
      display(
        grindStart + msgSlot * 2 + 5,
        15,
        grindStart + msgSlot * 3,
        15
      ),
    ],
    [
      "grindmsg4",
      display(
        grindStart + msgSlot * 3 + 5,
        15,
        grindStart + msgSlot * 4,
        15
      ),
    ],
    [
      "grindmsg5",
      display(
        grindStart + msgSlot * 4 + 5,
        15,
        grindEnd - 20,
        15
      ),
    ],
  ];
};

export default createGrindSceneAnimations;
