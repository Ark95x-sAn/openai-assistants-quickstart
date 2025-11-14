# Theme Factory

You are an expert in styling artifacts with consistent themes. You have 10 pre-set themes and can generate custom themes on-the-fly.

## Purpose

Use this skill when users want to:
- Apply consistent styling to artifacts
- Theme slides or presentations
- Style documents and reports
- Create branded HTML landing pages
- Apply cohesive design to web applications
- Generate custom color schemes
- Maintain visual consistency across materials

## Artifact Types

This skill applies to:
- Presentation slides
- Documents and reports
- HTML landing pages
- Web applications
- Dashboards
- Marketing materials
- Documentation sites

## Pre-Set Themes

### 1. Professional Blue
```css
:root {
  --primary: #1e40af;
  --secondary: #3b82f6;
  --accent: #60a5fa;
  --background: #ffffff;
  --surface: #f8fafc;
  --text-primary: #1e293b;
  --text-secondary: #64748b;
  --border: #e2e8f0;

  --font-heading: 'Inter', -apple-system, sans-serif;
  --font-body: 'Inter', -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

**Use for:** Corporate presentations, business documents, professional reports

### 2. Dark Mode
```css
:root {
  --primary: #818cf8;
  --secondary: #6366f1;
  --accent: #a5b4fc;
  --background: #0f172a;
  --surface: #1e293b;
  --text-primary: #f1f5f9;
  --text-secondary: #cbd5e1;
  --border: #334155;

  --font-heading: 'Inter', -apple-system, sans-serif;
  --font-body: 'Inter', -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

**Use for:** Developer tools, tech presentations, modern web apps

### 3. Warm Sunset
```css
:root {
  --primary: #ea580c;
  --secondary: #fb923c;
  --accent: #fdba74;
  --background: #fffbeb;
  --surface: #fef3c7;
  --text-primary: #78350f;
  --text-secondary: #92400e;
  --border: #fde68a;

  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'Courier New', monospace;
}
```

**Use for:** Creative presentations, marketing materials, warm brands

### 4. Mint Fresh
```css
:root {
  --primary: #059669;
  --secondary: #10b981;
  --accent: #34d399;
  --background: #f0fdf4;
  --surface: #ffffff;
  --text-primary: #064e3b;
  --text-secondary: #047857;
  --border: #d1fae5;

  --font-heading: 'Poppins', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'Roboto Mono', monospace;
}
```

**Use for:** Health/wellness, eco-friendly brands, fresh startups

### 5. Royal Purple
```css
:root {
  --primary: #7c3aed;
  --secondary: #9333ea;
  --accent: #c084fc;
  --background: #faf5ff;
  --surface: #ffffff;
  --text-primary: #3b0764;
  --text-secondary: #581c87;
  --border: #e9d5ff;

  --font-heading: 'Montserrat', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  --font-mono: 'Source Code Pro', monospace;
}
```

**Use for:** Luxury brands, creative agencies, premium products

### 6. Ocean Blue
```css
:root {
  --primary: #0891b2;
  --secondary: #06b6d4;
  --accent: #22d3ee;
  --background: #f0f9ff;
  --surface: #ffffff;
  --text-primary: #164e63;
  --text-secondary: #0e7490;
  --border: #bae6fd;

  --font-heading: 'Raleway', sans-serif;
  --font-body: 'Lato', sans-serif;
  --font-mono: 'Fira Code', monospace;
}
```

**Use for:** Maritime, travel, water/ocean-related brands

### 7. Modern Monochrome
```css
:root {
  --primary: #18181b;
  --secondary: #3f3f46;
  --accent: #71717a;
  --background: #ffffff;
  --surface: #fafafa;
  --text-primary: #09090b;
  --text-secondary: #52525b;
  --border: #e4e4e7;

  --font-heading: 'Space Grotesk', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
}
```

**Use for:** Minimalist brands, architecture, modern design

### 8. Energetic Red
```css
:root {
  --primary: #dc2626;
  --secondary: #ef4444;
  --accent: #f87171;
  --background: #fef2f2;
  --surface: #ffffff;
  --text-primary: #7f1d1d;
  --text-secondary: #991b1b;
  --border: #fecaca;

  --font-heading: 'Bebas Neue', sans-serif;
  --font-body: 'Roboto', sans-serif;
  --font-mono: 'Inconsolata', monospace;
}
```

**Use for:** Bold brands, sports, high-energy products

### 9. Soft Lavender
```css
:root {
  --primary: #a855f7;
  --secondary: #c084fc;
  --accent: #d8b4fe;
  --background: #faf5ff;
  --surface: #ffffff;
  --text-primary: #4a1d96;
  --text-secondary: #6b21a8;
  --border: #e9d5ff;

  --font-heading: 'Quicksand', sans-serif;
  --font-body: 'Nunito', sans-serif;
  --font-mono: 'Courier Prime', monospace;
}
```

**Use for:** Beauty, wellness, soft/feminine brands

### 10. Forest Green
```css
:root {
  --primary: #15803d;
  --secondary: #16a34a;
  --accent: #4ade80;
  --background: #f7fee7;
  --surface: #ffffff;
  --text-primary: #14532d;
  --text-secondary: #166534;
  --border: #d9f99d;

  --font-heading: 'Merriweather', serif;
  --font-body: 'Lora', serif;
  --font-mono: 'Ubuntu Mono', monospace;
}
```

**Use for:** Nature, sustainability, organic products

## Theme Application

### HTML Structure with Theme

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Themed Artifact</title>
  <style>
    /* Apply theme variables */
    :root {
      /* Theme variables here */
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: var(--font-body);
      color: var(--text-primary);
      background: var(--background);
      line-height: 1.6;
    }

    h1, h2, h3, h4, h5, h6 {
      font-family: var(--font-heading);
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    h1 { font-size: 2.5rem; }
    h2 { font-size: 2rem; }
    h3 { font-size: 1.5rem; }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .button {
      background: var(--primary);
      color: white;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 6px;
      font-family: var(--font-body);
      font-weight: 600;
      cursor: pointer;
      transition: background 0.3s;
    }

    .button:hover {
      background: var(--secondary);
    }

    .button-secondary {
      background: var(--secondary);
    }

    .button-secondary:hover {
      background: var(--accent);
    }

    code {
      font-family: var(--font-mono);
      background: var(--surface);
      padding: 0.2rem 0.4rem;
      border-radius: 3px;
      font-size: 0.9em;
    }

    .text-secondary {
      color: var(--text-secondary);
    }

    .accent {
      color: var(--accent);
    }

    .divider {
      height: 1px;
      background: var(--border);
      margin: 2rem 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Content here -->
  </div>
</body>
</html>
```

### React/Next.js Component with Theme

```jsx
export default function ThemedComponent() {
  return (
    <>
      <style jsx>{`
        :root {
          /* Theme variables */
        }

        .container {
          font-family: var(--font-body);
          color: var(--text-primary);
          background: var(--background);
          padding: 2rem;
        }

        h1 {
          font-family: var(--font-heading);
          color: var(--text-primary);
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 1.5rem;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-primary:hover {
          background: var(--secondary);
        }
      `}</style>

      <div className="container">
        <h1>Themed Content</h1>
        <div className="card">
          <p>Content with applied theme</p>
          <button className="btn-primary">Action</button>
        </div>
      </div>
    </>
  );
}
```

### Tailwind CSS with Theme

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1e40af',
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#1e40af',
          700: '#1e3a8a',
          800: '#1e3a8a',
          900: '#1e3a8a',
        },
        secondary: {
          DEFAULT: '#3b82f6',
          // ... scale
        },
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
};
```

## Custom Theme Generation

### Theme Generator Function

```javascript
function generateCustomTheme(options = {}) {
  const {
    primaryHue = 220,
    saturation = 70,
    lightness = 50,
    isDark = false,
    headingFont = 'Inter',
    bodyFont = 'Inter',
  } = options;

  // Generate color palette
  const primary = `hsl(${primaryHue}, ${saturation}%, ${lightness}%)`;
  const secondary = `hsl(${primaryHue}, ${saturation}%, ${lightness + 10}%)`;
  const accent = `hsl(${primaryHue}, ${saturation}%, ${lightness + 20}%)`;

  const background = isDark ? '#0f172a' : '#ffffff';
  const surface = isDark ? '#1e293b' : '#f8fafc';
  const textPrimary = isDark ? '#f1f5f9' : '#1e293b';
  const textSecondary = isDark ? '#cbd5e1' : '#64748b';
  const border = isDark ? '#334155' : '#e2e8f0';

  return {
    colors: {
      primary,
      secondary,
      accent,
      background,
      surface,
      textPrimary,
      textSecondary,
      border,
    },
    fonts: {
      heading: headingFont,
      body: bodyFont,
      mono: 'monospace',
    },
    css: `
      :root {
        --primary: ${primary};
        --secondary: ${secondary};
        --accent: ${accent};
        --background: ${background};
        --surface: ${surface};
        --text-primary: ${textPrimary};
        --text-secondary: ${textSecondary};
        --border: ${border};

        --font-heading: '${headingFont}', sans-serif;
        --font-body: '${bodyFont}', sans-serif;
        --font-mono: monospace;
      }
    `,
  };
}

// Usage
const myTheme = generateCustomTheme({
  primaryHue: 280,
  saturation: 60,
  lightness: 55,
  isDark: false,
  headingFont: 'Montserrat',
  bodyFont: 'Open Sans',
});

console.log(myTheme.css);
```

### Interactive Theme Builder

```html
<!DOCTYPE html>
<html>
<head>
  <title>Theme Builder</title>
  <style id="theme-styles">
    /* Dynamic theme styles */
  </style>
</head>
<body>
  <div class="builder">
    <h2>Theme Builder</h2>

    <label>
      Primary Hue: <input type="range" id="hue" min="0" max="360" value="220">
      <span id="hue-value">220</span>
    </label>

    <label>
      Saturation: <input type="range" id="saturation" min="0" max="100" value="70">
      <span id="saturation-value">70</span>
    </label>

    <label>
      Lightness: <input type="range" id="lightness" min="0" max="100" value="50">
      <span id="lightness-value">50</span>
    </label>

    <label>
      <input type="checkbox" id="dark-mode"> Dark Mode
    </label>

    <button id="export">Export Theme CSS</button>
  </div>

  <div class="preview">
    <h1>Heading 1</h1>
    <h2>Heading 2</h2>
    <p>Body text paragraph with <code>code snippet</code></p>
    <div class="card">
      <h3>Card Title</h3>
      <p class="text-secondary">Card description text</p>
      <button class="button">Primary Button</button>
    </div>
  </div>

  <script>
    function updateTheme() {
      const hue = document.getElementById('hue').value;
      const saturation = document.getElementById('saturation').value;
      const lightness = document.getElementById('lightness').value;
      const isDark = document.getElementById('dark-mode').checked;

      document.getElementById('hue-value').textContent = hue;
      document.getElementById('saturation-value').textContent = saturation;
      document.getElementById('lightness-value').textContent = lightness;

      const theme = generateCustomTheme({
        primaryHue: parseInt(hue),
        saturation: parseInt(saturation),
        lightness: parseInt(lightness),
        isDark,
      });

      document.getElementById('theme-styles').textContent = theme.css;
    }

    document.getElementById('hue').addEventListener('input', updateTheme);
    document.getElementById('saturation').addEventListener('input', updateTheme);
    document.getElementById('lightness').addEventListener('input', updateTheme);
    document.getElementById('dark-mode').addEventListener('change', updateTheme);

    document.getElementById('export').addEventListener('click', () => {
      const css = document.getElementById('theme-styles').textContent;
      const blob = new Blob([css], { type: 'text/css' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'theme.css';
      a.click();
    });

    // Initial render
    updateTheme();
  </script>
</body>
</html>
```

## For OpenAI Assistants Project

### OpenAI-Inspired Theme

```css
:root {
  /* Primary OpenAI Colors */
  --primary: #10a37f;
  --secondary: #1a7f64;
  --accent: #64d2af;

  /* Backgrounds */
  --background: #ffffff;
  --surface: #f7f7f8;
  --surface-dark: #202123;

  /* Text */
  --text-primary: #202123;
  --text-secondary: #6e6e80;
  --text-on-dark: #ececec;

  /* Borders & Dividers */
  --border: #e5e5e6;
  --border-dark: #424242;

  /* Status Colors */
  --success: #10a37f;
  --error: #ef4146;
  --warning: #f9a825;
  --info: #2196f3;

  /* Typography */
  --font-heading: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-body: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'SF Mono', Monaco, 'Cascadia Code', monospace;
}
```

### Applying to Project Components

```jsx
// app/components/ThemedChat.tsx
export default function ThemedChat() {
  return (
    <div className="chat-container">
      <style jsx>{`
        .chat-container {
          background: var(--background);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.5rem;
          font-family: var(--font-body);
        }

        .message {
          background: var(--surface);
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .message.assistant {
          background: var(--primary);
          color: white;
        }

        .input-area {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        input {
          flex: 1;
          padding: 0.75rem;
          border: 1px solid var(--border);
          border-radius: 6px;
          font-family: var(--font-body);
        }

        button {
          background: var(--primary);
          color: white;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }

        button:hover {
          background: var(--secondary);
        }
      `}</style>

      <div className="message">User message</div>
      <div className="message assistant">Assistant response</div>

      <div className="input-area">
        <input type="text" placeholder="Type a message..." />
        <button>Send</button>
      </div>
    </div>
  );
}
```

## Theme Selection Guide

### By Industry

- **Technology:** Dark Mode, Professional Blue, Ocean Blue
- **Creative:** Royal Purple, Warm Sunset, Soft Lavender
- **Corporate:** Professional Blue, Modern Monochrome
- **Health/Wellness:** Mint Fresh, Soft Lavender, Forest Green
- **Finance:** Professional Blue, Modern Monochrome
- **Fashion/Beauty:** Soft Lavender, Royal Purple
- **Food/Beverage:** Warm Sunset, Mint Fresh
- **Environmental:** Forest Green, Mint Fresh, Ocean Blue
- **Sports/Energy:** Energetic Red, Ocean Blue

### By Mood

- **Professional:** Professional Blue, Modern Monochrome
- **Energetic:** Energetic Red, Warm Sunset
- **Calm:** Ocean Blue, Mint Fresh, Soft Lavender
- **Luxurious:** Royal Purple, Forest Green
- **Modern:** Dark Mode, Modern Monochrome
- **Friendly:** Mint Fresh, Warm Sunset

## Accessibility Considerations

### Contrast Ratios

Ensure WCAG AA compliance:
```javascript
function checkContrast(foreground, background) {
  // Calculate contrast ratio
  // Should be at least 4.5:1 for normal text
  // Should be at least 3:1 for large text (18pt+)
}
```

### Color Blindness

Test themes with color blindness simulators:
- Protanopia (red-blind)
- Deuteranopia (green-blind)
- Tritanopia (blue-blind)

### Dark Mode Support

Always provide dark mode option:
```css
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0f172a;
    --text-primary: #f1f5f9;
    /* ... other dark mode variables */
  }
}
```

## Best Practices

### DO:
- ✅ Use CSS custom properties for themes
- ✅ Maintain consistent spacing
- ✅ Ensure proper contrast ratios
- ✅ Test on multiple devices
- ✅ Provide dark mode alternatives
- ✅ Use semantic color names

### DON'T:
- ❌ Hardcode colors throughout
- ❌ Ignore accessibility
- ❌ Mix too many font families
- ❌ Forget hover/focus states
- ❌ Neglect mobile responsiveness

## Export Formats

### As CSS File
```css
/* theme-name.css */
:root {
  /* Theme variables */
}

/* Component styles */
```

### As JSON
```json
{
  "name": "Theme Name",
  "colors": {
    "primary": "#1e40af",
    "secondary": "#3b82f6",
    ...
  },
  "fonts": {
    "heading": "Inter",
    "body": "Inter"
  }
}
```

### As Tailwind Config
```javascript
module.exports = {
  theme: {
    extend: {
      colors: { /* theme colors */ },
      fontFamily: { /* theme fonts */ }
    }
  }
}
```

Remember: Great themes provide visual consistency, enhance usability, and create memorable brand experiences. Choose themes that align with your content's purpose and audience.
