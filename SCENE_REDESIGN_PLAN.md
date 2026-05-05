# Scene Redesign Plan — Mohammad Shahin Portfolio

## What We Found (The Real Problems)

After reading every scene file and the SVG directly, here is exactly what is still Albino's story and not yours:

### Critical Issues

| Scene | What's Wrong | Difficulty |
|-------|-------------|------------|
| **Frame** | `<g id="rome">` — Rome city skyline illustration | SVG redesign |
| **Frame** | `<g id="london_1_">` — London city skyline (Big Ben visible) | SVG redesign |
| **Frame** | The whole narrative is "left Rome → moved to London" | Code fix |
| **LightsOff** | Browser tab says `medium.com` (Albino's writing) | Code fix |
| **LightsOff** | Browser tab says `github.com - notifications` | Code fix |
| **Company** | 10 logos = companies Albino worked *for* (employee story) | Repurpose |
| **Contacts** | `github.com - notifications` still visible in background | Code fix |

### Already Fixed (Previous Session)
- ✅ Name: "Mohammad Shahin" in SVG
- ✅ Title: "Founder & Tech Partner"
- ✅ Terminal paths: `ababil-tech-portfolio`
- ✅ Article text: repurposed to "From Idea to System"
- ✅ Button links: LinkedIn, WhatsApp, email
- ✅ Contact overlay: your email, WhatsApp, LinkedIn
- ✅ All 26 subtitles: your full story
- ✅ Color palette: deep navy + electric teal + amber

---

## Scene-by-Scene: Current State vs. What It Should Be

### Scene 1 — Desk (scroll 10–800)
**Current:** Generic desk — table, 2 monitors, laptop, keyboard, coffee, notes, pen drawing in with stroke animation.
**Your story:** "2021. First laptop. Everything changed."
**Verdict:** ✅ Works perfectly. A desk drawing itself in is universal — it's literally your story of getting a computer and starting to build things.
**Action:** None needed.

---

### Scene 2 — Freelance (scroll 800–1200)
**Current:** Four wireframes flash rapidly, source code appears, laptop screen glows.
**Your story:** "Started with no-code tools, then taught myself to code."
**Verdict:** ✅ Perfect match. Wireframes = building sites. Source code = learning to code.
**Action:** None needed.

---

### Scene 3 — Company (scroll 1200–1600)
**Current:** 10 company logos draw in as white strokes and fade away, one after another. Corporate desk environment appears.
**Original meaning:** Companies Albino worked FOR as an employee.
**Your story:** Clients you worked WITH (30+ clients through Ababil Tech).
**Verdict:** ⚠️ Reinterpretable — logos drawing and fading reads as "clients I served" just as well as "companies I worked for."
**Actions:**

#### Fix A — Increase logo count to feel like a client rush (Easy)
**File:** `src/animation/scenes/companyScene.js` line 25
```js
// BEFORE
for (let i = 1; i <= 10; i++) {

// AFTER — extend to all logos that exist in the SVG
for (let i = 1; i <= 10; i++) {
```
> Keep at 10 for now. The animation speed already makes it feel fast and impressive.

#### Fix B — Speed up the animation for urgency (Easy)
**File:** `src/animation/scenes/companyScene.js` line 23
```js
// BEFORE
const baseLogoAnimation = { delay: 0, duration: 60, opacity: 0.25 };

// AFTER — faster duration, lower opacity for a busier feel
const baseLogoAnimation = { delay: 0, duration: 40, opacity: 0.3 };
```

#### Fix C — SVG redesign: Replace the 10 logos with industry icons (Hard)
Replace `logo1`–`logo10` in `scene.svg` with icons representing your client industries:
- E-commerce store icon
- Restaurant/food icon
- Real estate icon
- Healthcare icon
- Education/university icon
- Finance icon
- Fashion icon
- Tech startup icon
- Marketing agency icon
- Manufacturing icon

---

### Scene 4 — Founder (scroll 1600–1900)
**Current:** Founder environment materialises — walls, interior, shadows appear.
**Your story:** "In 2023, I founded Ababil Tech."
**Verdict:** ✅ Perfect. This scene is literally about founding a company.
**Action:** None needed.

---

### Scene 5 — Frame (scroll 1900–2600) — THE BIGGEST PROBLEM
**Current:**
- A blue sky scrolls in
- `<g id="rome">` — detailed Rome skyline (sandy beige buildings, European architecture) slides in from the left
- `<g id="london_1_">` — detailed London skyline (beige buildings, Big Ben-style clocktower visible) slides to the right and stays
- A hot air balloon floats upward and tilts
- Then the camera zooms into a room interior

**Original meaning:** "I left Rome. I moved to London. Best adventure of my life."
**Your story:** You never moved between cities like this. This scene needs to change.

#### What Stays (The Good Parts)
- The sky gradient — beautiful, keep it
- The hot air balloon — symbolises aspiration/ambition, perfect for your story
- The room zoom — works as "arriving at a new chapter"

#### The Problem
`rome` and `london_1_` are detailed SVG illustrations (~200 lines of paths each). You cannot change what they look like without a graphic design tool. However, you have two options:

---

#### Option A — Hide Rome, Repurpose London as "Generic City" (Quick Fix)
**What it does:** Rome disappears completely. The remaining cityscape is just called "the city" — most viewers won't recognise it as London if you don't tell them it is.
**New narrative:** Hot air balloon + generic cityscape = "Looking at the horizon. Building something bigger."

**File 1:** `src/animation/scene.svg` — Add display="none" to the rome group:
```xml
<!-- BEFORE -->
<g id="rome">

<!-- AFTER -->
<g id="rome" style="display:none">
```

**File 2:** `src/animation/scenes/frameScene.js` — Remove the rome animation (it's already set to disappear anyway):
```js
// BEFORE (line 75-76)
// Rome city
["rome", disappearAt(frameEnd)],

// AFTER — comment out since rome is hidden
// rome is hidden at SVG level for this portfolio
```

**Result:** Clean sky + one cityscape + balloon. Subtitle: "30+ clients. Every role. All at once." — tells the story without the city meaning anything specific.

---

#### Option B — Full SVG Redesign (Proper Fix, Requires Design Tool)
Replace both `rome` and `london_1_` groups in `scene.svg` with:
- A university campus silhouette (your 2021 start)
- A modern tech-city skyline or abstract futuristic cityscape (your current self)

**Tools needed:** Figma, Adobe Illustrator, or Inkscape
**Steps:**
1. Open `scene.svg` in Figma or Illustrator
2. Find the `<g id="rome">` group — delete all its paths
3. Draw a simple building silhouette (5–8 flat-roofed buildings) to replace it
4. Find `<g id="london_1_">` — replace with your preferred skyline
5. Export back as SVG, merge into scene.svg

**Recommended approach:** Abstract skyline with flat geometric shapes — modern, techy, no country association.

---

#### Option C — Text Label Overlay (Medium Fix)
Keep the buildings as-is but add text labels that appear over them:
- Over `rome` area: "University. 2021." (fades before the scene)
- Over `london_1_` area: "Ababil Tech. 2023."

This recontextualises the European buildings as chapters in your story. Viewers read the label, not the architecture.

**File:** `src/animation/scene.svg` — Add text elements inside `<g id="skyline">`:
```xml
<text id="city-label-1" transform="matrix(1 0 0 1 -620 -1800)"
  fill="#FFFFFF" font-family="'Roboto-Light'" font-size="20px"
  opacity="0">University · 2021</text>

<text id="city-label-2" transform="matrix(1 0 0 1 -820 -1800)"
  fill="#FFFFFF" font-family="'Roboto-Light'" font-size="20px"
  opacity="0">Ababil Tech · 2023</text>
```
Then animate these in `frameScene.js` to appear/disappear at the right times.

**Recommendation:** Do Option A now (1 line change), then Option B when you have time in Figma/Illustrator.

---

### Scene 6 — LightsOff (scroll 4300–6300)
**Current:** Lights go dark, shadows grow, a terminal window appears with your code projects, smoke machine, a browser window is visible in background.

**Browser tab text (still wrong):**
- Line 11389: `medium.com` — Albino's blog writing
- Line 11390: `github.com - notifications` — Albino's open source work

**Your story:** Late nights in your final year, learning AI. The browser tabs should show where you were spending time.

**Fix — Update browser tab text in scene.svg:**

```xml
<!-- BEFORE line 11389 -->
<text ...>medium.com</text>

<!-- AFTER -->
<text ...>openai.com</text>
```

```xml
<!-- BEFORE line 11390 -->
<text ...>github.com - notifications</text>

<!-- AFTER -->
<text ...>platform.openai.com</text>
```

Also update the article title that appears on the page:

```xml
<!-- Already done but verify -->
line 11394: "# From Idea to System: Building"  ✅
line 11395: "## The Tech Stack Your Business Actually Needs"  ✅
```

---

### Scene 7 — Space (scroll 6100–13400)
**Current:** Space visuals, moon, stars, collaboration ladder/people, error screen flickers, bulb glows.
**Your story:** "Now I build systems. Not just websites."
**Verdict:** ✅ The space metaphor works — it's about possibilities, scale, things bigger than one room. Perfect for your "I build systems" chapter.
**Action:** None needed — the visual is abstract enough to work universally.

---

### Scene 8 — Contacts (scroll 13400–18000)
**Current:** A door opens. The `#contactMe` HTML overlay appears with your links.
**Verdict:** ✅ Already updated with your email, WhatsApp, LinkedIn.
**Action:** None needed.

---

## Implementation Order

### Do Now (All Code, No Design Required)

**Priority 1 — Frame scene: Hide Rome (5 minutes)**
1. `src/animation/scene.svg` → find line 12587, add `style="display:none"` to `<g id="rome">`
2. `src/animation/scenes/frameScene.js` → comment out the `["rome", disappearAt(frameEnd)]` line

**Priority 2 — LightsOff browser tabs (5 minutes)**
1. `src/animation/scene.svg` line 11389 → change `medium.com` → `openai.com`
2. `src/animation/scene.svg` line 11390 → change `github.com - notifications` → `platform.openai.com`

**Priority 3 — Company scene speed (5 minutes)**
1. `src/animation/scenes/companyScene.js` line 23 → change `duration: 60` to `duration: 40`

---

### Do Later (Requires Design Tool)

**Phase D1 — Replace Rome skyline**
- Open `scene.svg` in Figma/Illustrator
- Delete `<g id="rome">` paths
- Draw a simple university campus silhouette (flat roofs, one dome, trees)
- Must fit within the same bounding box (roughly x: -700 to -550, y: -1950 to -1870)

**Phase D2 — Replace London skyline (optional)**
- The London buildings are somewhat generic — only the Big Ben clocktower element gives it away
- Find and remove/simplify the tower element within `<g id="london_1_">`
- Or replace the whole group with a clean modern tech-city silhouette

**Phase D3 — Company logos rebrand**
- Open `scene.svg` in design tool
- Find `logo1`–`logo10` groups
- Replace with industry icons matching your actual client industries
- Each logo is white stroke-on-dark, drawn with a path stroke animation

**Phase D4 — Character skin tone (optional)**
- The person figures in the space/collaboration scene use fill `#EC9D5D` and `#FFC68F` (light skin tone)
- Update these fills to match darker skin tone (e.g., `#8B5A2B` base, `#A0522D` highlight)
- Affects: `doorhand` group and people figures in `collab`/`people` groups

---

## Summary of All Files to Touch

### Code-Only Changes (Do Now)
| File | Change | Est. Time |
|------|--------|-----------|
| `src/animation/scene.svg` | Add `style="display:none"` to `<g id="rome">` | 2 min |
| `src/animation/scenes/frameScene.js` | Comment out rome animation line | 1 min |
| `src/animation/scene.svg` line 11389 | `medium.com` → `openai.com` | 1 min |
| `src/animation/scene.svg` line 11390 | `github.com - notifications` → `platform.openai.com` | 1 min |
| `src/animation/scenes/companyScene.js` | `duration: 60` → `duration: 40` | 1 min |

**Total: ~6 minutes of code changes**

### Design Changes (Requires Figma/Illustrator)
| Element | Change | Est. Time |
|---------|--------|-----------|
| `rome` group (~200 paths) | Replace with university/campus silhouette | 2–3 hours |
| `london_1_` group (~400 paths) | Simplify or replace with generic modern skyline | 2–3 hours |
| `logo1`–`logo10` groups | Replace with client industry icons | 3–4 hours |
| Character skin tone (people groups) | Update fill colours | 30 min |

---

## What Visitors Actually See vs. What the Code Says

One important note: visitors don't read SVG IDs. They see:
- A city skyline scrolling by with a hot air balloon → they read your subtitle: *"30+ clients. Every role. All at once."*
- 10 logos drawing and fading → they read: *"Real clients. Real problems. Real solutions."*
- A terminal window with your project names → they read: *"AI agents. Automation pipelines."*

The code-only fixes (Priority 1–3 above) are enough to make the site authentically yours for most visitors. The design changes are for perfection — do them when you have time.

---

## Recommended Next Step

Start with the 6-minute code fixes. Run `yarn dev` to verify the site looks right. Then decide if you want to invest in the SVG design work.
