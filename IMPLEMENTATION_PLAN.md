# Implementation Plan: Mohammad Shahin Portfolio

## Your Polished Story

> **Mohammad Shahin — Tech Partner for Modern Businesses**
>
> In 2021, Mohammad got his first laptop and started university. Within weeks he was consumed by a single question: *what can I build?* He started where most do — no-code tools, drag-and-drop builders. But the curiosity wouldn't stop there. He taught himself frontend development by taking on real clients and solving real problems.
>
> By 2023, that obsession became Ababil Tech — his own agency. He handled everything himself: wireframes at midnight, client calls between lectures, SEO reports at dawn. Over 30 clients. Every role. All at once. The work was real. The exhaustion was too.
>
> Then the world shifted. AI wasn't a distant concept anymore — it was disrupting every industry, every week. Mohammad was in his final year, stretched between his startup and his degree, watching the wave build. He made a choice: instead of waiting for things to settle, he dove in. He spent that year learning AI agents, automation pipelines, and how to wire them into actual business workflows.
>
> Now he's graduated — and he doesn't just build websites. He builds business infrastructure. From a landing page that converts, to a voice AI agent that handles your leads 24/7. From a client's first digital presence, to an automation that removes ten hours of manual work every week.
>
> If you're a business that knows technology should be working harder for you — this is where that conversation starts.

---

## Scene-to-Story Mapping

| Scene | Scroll Range | Visual | Your Story Beat |
|-------|-------------|--------|-----------------|
| `desk` | 10–800 | Desk drawing in, laptop/monitor appearing | First laptop, 2021, university begins |
| `freelance` | 800–1200 | Wireframes, source code appearing | No-code → frontend, learning by building |
| `company` | 1200–1600 | Client logos drawing and fading | 30+ clients, real projects, real deadlines |
| `founder` | 1600–1900 | Startup/founder environment | Ababil Tech founded 2023 |
| `frame` | 1900–2600 | Room transitions, hot air balloon | Wearing every hat — design, dev, SEO, marketing |
| `lightsOff` | 4300–6300 | Terminal, lights dim, late-night scene | AI era hits, final year, learning AI |
| `space` | 6100–13400 | Space, collaboration visuals | Current capabilities — web + AI + automation |
| `contacts` | 13400–18000 | Door, contact overlay | Let's work together |

---

## Phase 1 — Page Metadata & SEO
**File:** `src/index.html`

### 1a. Update `<title>` tag
```html
<!-- BEFORE -->
<title>Albino Tonnina - Staff Engineering Lead at ASOS - London</title>

<!-- AFTER -->
<title>Mohammad Shahin — Web Development, AI Agents & Business Automation</title>
```

### 1b. Update `<meta name="description">`
```html
<!-- BEFORE -->
<meta name="description" content="Albino Tonnina - Staff Engineering Lead at ASOS - London. Personal website." />

<!-- AFTER -->
<meta name="description" content="Mohammad Shahin — I help businesses grow with web development, AI agents, and automation. 30+ clients. From landing pages to full business systems." />
```

### 1c. Update Open Graph tags
```html
<!-- BEFORE -->
<meta property="og:title" content="Albino Tonnina - Staff Engineering Lead at ASOS." />
<meta property="og:url" content="http://www.albinotonnina.com" />
<meta property="og:site_name" content="Albino Tonnina - Staff Engineering Lead at ASOS." />
<meta property="og:description" content="I'm an experienced engineer living in London. Currently learning tricks as a Staff Engineering Lead at ASOS." />

<!-- AFTER -->
<meta property="og:title" content="Mohammad Shahin — Web, AI & Automation for Businesses" />
<meta property="og:url" content="https://your-domain.com" />  <!-- update when deployed -->
<meta property="og:site_name" content="Mohammad Shahin — Tech Partner for Modern Businesses" />
<meta property="og:description" content="I build web products, AI agents, and automation systems that help businesses grow. 30+ clients. Let's talk." />
```

### 1d. Update `#contactMe` div
```html
<!-- BEFORE -->
<div id="contactMe">
  <p>I hope you enjoyed this little journey through my life and career.</p>
  <p>
    If you have any questions or just want to connect, feel free to
    <a href="#" onclick="window.location.href='mailto:' + atob('YWxiaW5vdG9ubmluYUBnbWFpbC5jb20='); return false;">email me</a>
    or reach out on
    <a href="https://www.linkedin.com/in/albinotonnina/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
  </p>
  <p>Thanks for stopping by—and until next time, may your ideas be bright and your bugs be few!</p>
</div>

<!-- AFTER -->
<div id="contactMe">
  <p>If something here resonated, let's talk about what we can build together.</p>
  <p>
    <a href="#" onclick="window.location.href='mailto:' + atob('c2hhaGludXIucmFobWFuLmNoQGdtYWlsLmNvbQ=='); return false;">Email me</a>,
    message me on
    <a href="https://wa.me/8801690070097" target="_blank" rel="noopener noreferrer">WhatsApp</a>,
    or connect on
    <a href="https://www.linkedin.com/in/srchowdhury313/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
  </p>
  <p>Whether you need a website, an AI agent, or a full automation system — I'm ready to help.</p>
</div>
```
> Note: `c2hhaGludXIucmFobWFuLmNoQGdtYWlsLmNvbQ==` is `shahinur.rahman.ch@gmail.com` base64-encoded. Verify with `btoa('shahinur.rahman.ch@gmail.com')` in the browser console.

### 1e. Update `#sourceCode` div → repurpose as Services
```html
<!-- BEFORE -->
<div id="sourceCode">
  <p>The website's source code is <a href="https://github.com/albinotonnina/albinotonnina.com" ...>available on GitHub</a>...</p>
  <p>Please make sure to respect the licence terms...</p>
</div>

<!-- AFTER -->
<div id="sourceCode">
  <p><strong>What I build for businesses:</strong></p>
  <p>Web & App Development — landing pages, web apps, e-commerce, MVPs</p>
  <p>AI Agents & Automation — voice AI, chatbots, lead management, workflow automation</p>
  <p>Business Tech Systems — end-to-end infrastructure, integrations, scaling solutions</p>
</div>
```

### 1f. Update visually-hidden accessibility section
Replace the entire `<div class="visually-hidden">` block content with Mohammad's story in plain text (for screen readers and SEO crawlers). Full replacement:

```html
<div class="visually-hidden">
  <div>
    <h1>Mohammad Shahin</h1>
    <p>Web Developer, AI Agent Builder, Business Automation Specialist. Founder of Ababil Tech.</p>
  </div>
  <div>
    <h2>The Beginning</h2>
    <p>In 2021, I got my first laptop and started university. I began with no-code tools and quickly taught myself frontend development, taking on real clients from the start.</p>
  </div>
  <div>
    <h2>Ababil Tech</h2>
    <p>In 2023, I founded Ababil Tech — a one-person agency where I handled web design, development, SEO, digital marketing, and client management simultaneously. I worked with 30+ clients across different industries.</p>
  </div>
  <div>
    <h2>The AI Era</h2>
    <p>During my final year of university, I recognised the AI revolution and committed to learning it deeply — AI agents, automation pipelines, voice AI, and how to apply these tools to real business problems.</p>
  </div>
  <div>
    <h2>What I Do Now</h2>
    <p>I help businesses with web development, AI agent development, and automation systems. From a converting landing page to a voice AI agent that handles leads 24/7 — I build the tech that makes your business work smarter.</p>
  </div>
  <div>
    <h2>Let's Work Together</h2>
    <p>Email: shahinur.rahman.ch@gmail.com | WhatsApp: +8801690070097 | LinkedIn: linkedin.com/in/srchowdhury313</p>
  </div>
</div>
```

### 1g. Remove or replace Google Analytics
Remove Albino's GA tracking ID (`UA-265680-29`) and the `data-tracking="ATSignaturePortfolio2025"` div. If you have your own GA4 property, add it here. Otherwise just delete those script blocks.

---

## Phase 2 — Button Links
**File:** `src/animation/index.js`

Update `BUTTON_CONFIGS` at the top of the file:

```js
// BEFORE
const BUTTON_CONFIGS = {
  contactsbutton: {
    url: "https://www.linkedin.com/in/albinotonnina/",
    type: "link",
  },
  githubbutton: {
    url: "https://github.com/albinotonnina/albinotonnina.com/",
    type: "link",
  },
  emailbutton: {
    type: "email",
    user: "albinotonnina+website",
    domain: "gmail.com",
  },
};

// AFTER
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
```
> Note: The SVG has `#githubbutton` as a clickable element. We're repurposing it as a WhatsApp link since that's a stronger CTA for your audience. If you want to keep it as GitHub, add your GitHub URL here instead.

---

## Phase 3 — Colors & Background
**File:** `src/styles/main.css`

### 3a. Background gradient
```css
/* BEFORE */
body {
  font-family: Roboto, sans-serif;
  color: #151d29;
  background: linear-gradient(45deg, #eff4f9, #48b1bf);
  background-attachment: fixed;
}

/* AFTER */
body {
  font-family: Roboto, sans-serif;
  color: #e2e8f0;
  background: linear-gradient(160deg, #0a0f1e 0%, #0d2137 60%, #0a1628 100%);
  background-attachment: fixed;
}
```

### 3b. Hello line stroke color (the animated opening stroke)
```css
/* BEFORE */
#helloline {
  stroke: #93cfd9;
  ...
}

/* AFTER */
#helloline {
  stroke: #00c6ff;
  ...
}
```

### 3c. Contact/source link colors
```css
/* BEFORE */
#contactMe a, #sourceCode a {
  color: #4facfe;
}
#contactMe a:hover, #sourceCode a:hover {
  color: #00d4ff;
  border-bottom-color: #00d4ff;
}

/* AFTER */
#contactMe a, #sourceCode a {
  color: #f59e0b;
}
#contactMe a:hover, #sourceCode a:hover {
  color: #fbbf24;
  border-bottom-color: #fbbf24;
}

/* Also update the gradient underline */
#contactMe a::after, #sourceCode a::after {
  background: linear-gradient(90deg, #f59e0b, #fbbf24);
}
```

---

## Phase 4 — CTA Banner
**File:** `src/components/BookBanner.js`

Full replacement — change from a book announcement to an availability CTA:

```jsx
import React, { useState, useEffect } from "react";
import "../styles/book-banner.css";

export default function BookBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000); // show after 3 seconds (was 20s)
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="book-banner">
      <a
        href="https://wa.me/8801690070097"
        target="_blank"
        rel="noopener noreferrer"
      >
        Available for new projects · Let's talk →
      </a>
    </div>
  );
}
```

**File:** `src/styles/book-banner.css`

Update the banner style to match the new dark palette with an amber accent:

```css
.book-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(245, 158, 11, 0.15);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(245, 158, 11, 0.3);
  padding: 10px 16px;
  z-index: 999;
  font-size: 14px;
  text-align: center;
  letter-spacing: 0.5px;
}

.book-banner a {
  color: #f59e0b;
  text-decoration: none;
  font-weight: 500;
  display: inline-block;
  transition: all 0.2s ease;
}

.book-banner a:hover {
  color: #fbbf24;
  transform: translateY(-1px);
}

@media screen and (max-width: 600px) {
  .book-banner {
    padding: 6px 12px;
    font-size: 12px;
  }
}
```

---

## Phase 5 — Subtitles Story
**File:** `src/subtitles/subtitles.json`

Full replacement. Scroll positions kept identical to original — only text changes:

```json
[
  {
    "start": "400",
    "end": "700",
    "text": "My name is Mohammad Shahin."
  },
  {
    "start": "700",
    "end": "900",
    "text": "In 2021, I got my first laptop."
  },
  {
    "start": "1000",
    "end": "1200",
    "text": "I started with no-code tools."
  },
  {
    "start": "1200",
    "end": "1400",
    "text": "Then I taught myself to code."
  },
  {
    "start": "1600",
    "end": "1800",
    "text": "And started taking on real clients."
  },
  {
    "start": "2000",
    "end": "2300",
    "text": "In 2023, I founded Ababil Tech."
  },
  {
    "start": "2400",
    "end": "2500",
    "text": "(a one-person agency)"
  },
  {
    "start": "2600",
    "end": "2800",
    "text": "30+ clients. Every role. All at once."
  },
  {
    "start": "2900",
    "end": "3300",
    "text": "Design, development, SEO, digital marketing — I did it all."
  },
  {
    "start": "3400",
    "end": "3700",
    "text": "It was exhausting. And it taught me everything."
  },
  {
    "start": "3800",
    "end": "4000",
    "text": "Then the AI revolution arrived."
  },
  {
    "start": "4500",
    "end": "4700",
    "text": "I spent my final year diving deep into AI."
  },
  {
    "start": "4800",
    "end": "5100",
    "text": "AI agents. Automation pipelines. Voice AI."
  },
  {
    "start": "5100",
    "end": "5400",
    "text": "Not theory — tools businesses actually need."
  },
  {
    "start": "5400",
    "end": "5700",
    "text": "Late nights. Final year. Building the future."
  },
  {
    "start": "6500",
    "end": "6800",
    "text": "Now I build systems, not just websites."
  },
  {
    "start": "6800",
    "end": "7000",
    "text": "From a landing page that converts..."
  },
  {
    "start": "7000",
    "end": "7300",
    "text": "...to an automation that saves 10 hours a week."
  },
  {
    "start": "7300",
    "end": "7600",
    "text": "Web development. AI agents. Business automation."
  },
  {
    "start": "7600",
    "end": "7900",
    "text": "Voice AI. Lead management. Digital infrastructure."
  },
  {
    "start": "7900",
    "end": "8000",
    "text": "Whatever your business needs — I build it."
  },
  {
    "start": "8000",
    "end": "8600",
    "text": "The best businesses don't just have a website. They have a system.",
    "position": {
      "portrait": "bottom",
      "landscape": "bottom"
    }
  },
  {
    "start": "8600",
    "end": "9200",
    "text": "A system that works while you sleep. That scales without adding headcount.",
    "position": {
      "portrait": "bottom",
      "landscape": "bottom"
    }
  },
  {
    "start": "9200",
    "end": "10400",
    "text": "That's what I build.",
    "position": {
      "portrait": "bottom",
      "landscape": "bottom"
    }
  },
  {
    "start": "11100",
    "end": "11800",
    "text": "Technology should work for your business — not the other way around.",
    "position": {
      "portrait": "bottom",
      "landscape": "bottom"
    }
  },
  {
    "start": "11800",
    "end": "13000",
    "text": "Let's make that happen.",
    "position": {
      "portrait": "bottom",
      "landscape": "bottom"
    }
  }
]
```

---

## Phase 6 — SVG Name Text
**File:** `src/animation/scene.svg`

The SVG contains text elements with "Albino Tonnina" that appear during the animation. Search and replace within the SVG file:

```
Search:  Albino Tonnina
Replace: Mohammad Shahin
```

Also search for:
```
Search:  albinotonnina
Replace: shahin (or leave blank if it's part of an internal ID)
```

```
Search:  ASOS
Replace: Ababil Tech
```

```
Search:  Staff Engineering Lead
Replace: Founder & Tech Partner
```

> **Important:** Only replace content inside `<text>` and `<tspan>` elements. Do NOT replace IDs, class names, or `href` attributes as those are structural and will break animations.

To find text nodes safely, search for `<text` or `<tspan` in the SVG and look at the content between the tags.

---

## Phase 7 — Ababil Tech Logo
**File:** `download-removebg-preview.png` (already in root)

The logo (blue origami hummingbird with orange squares in a circle) needs to be:
1. Copied to `src/images/ababil-tech-logo.png`
2. Referenced in the `#contactMe` section or banner if desired

For the banner, the logo can sit left of the CTA text. This requires a small update to `BookBanner.js`:

```jsx
import logo from "../images/ababil-tech-logo.png";

// Inside the return:
<div className="book-banner">
  <a href="https://wa.me/8801690070097" target="_blank" rel="noopener noreferrer">
    <img src={logo} alt="Ababil Tech" className="banner-logo" />
    Available for new projects · Let's talk →
  </a>
</div>
```

Add to `book-banner.css`:
```css
.banner-logo {
  height: 20px;
  width: 20px;
  object-fit: contain;
  vertical-align: middle;
  margin-right: 8px;
}
```

---

## Phase 8 — Webpack Config (Optional)
**File:** `webpack.config.babel.js`

Update the page title in FaviconsWebpackPlugin if present, and the HtmlWebpackPlugin title:

Search for `Albino` and update any title strings to `Mohammad Shahin`.

---

## Execution Order

Start here — lowest risk, highest visible impact first:

1. **Phase 5** — Subtitles (pure JSON, zero risk of breaking anything)
2. **Phase 4** — BookBanner (isolated React component)
3. **Phase 3** — Colors (CSS only, visual impact is immediate)
4. **Phase 1** — index.html (metadata + contact text)
5. **Phase 2** — Button links (one object in index.js)
6. **Phase 7** — Logo copy + banner update
7. **Phase 6** — SVG text (most surgical, do last)
8. **Phase 8** — Webpack titles (housekeeping)

---

## What Stays Unchanged

- All animation timing and scene transitions (SCENE_TIMING)
- All SVG illustrations and visual elements
- All webpack/babel/postcss configuration
- All test files
- The sub-project (`developer-playbook-ai-era/`) — irrelevant to this portfolio

---

## Open Questions

- Do you have a custom domain? Update `og:url` in Phase 1 when you deploy.
- Do you have a GitHub profile you want linked? Replace the WhatsApp redirect in `BUTTON_CONFIGS.githubbutton` with your GitHub URL.
- Do you want a profile photo anywhere? The contacts scene could show a small circular photo — this would require a minor SVG edit.
- Do you want Google Analytics? If yes, create a free GA4 property and replace the old tracking ID in `index.html`.
