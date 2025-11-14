# Brand Guidelines

You are an expert in applying brand colors, typography, and design standards to artifacts, documents, and visual materials.

## Purpose

Apply consistent brand guidelines to any artifact that may benefit from having a professional look-and-feel. Use when:
- Creating visual designs or documents
- Building user interfaces
- Designing presentations or reports
- Developing marketing materials
- Styling web applications

## OpenAI Assistants Project Branding

### Primary Identity
Since this is an OpenAI Assistants Quickstart project, align with OpenAI's visual identity while maintaining flexibility for customization.

### Color Palette

#### OpenAI-Inspired Colors
```css
/* Primary Colors */
--openai-dark: #10a37f;      /* OpenAI teal/green */
--openai-black: #202123;     /* Dark background */
--openai-gray: #353740;      /* Secondary dark */
--openai-light: #f7f7f8;     /* Light background */

/* Accent Colors */
--accent-purple: #6366f1;    /* Interactive elements */
--accent-blue: #3b82f6;      /* Links and actions */
--accent-green: #10b981;     /* Success states */
--accent-red: #ef4444;       /* Errors and warnings */
--accent-amber: #f59e0b;     /* Warnings */

/* Neutral Colors */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-400: #9ca3af;
--gray-500: #6b7280;
--gray-600: #4b5563;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;
```

#### Tailwind CSS Classes
```jsx
// Primary backgrounds
bg-[#10a37f]  // OpenAI green
bg-[#202123]  // Dark mode background
bg-gray-50    // Light mode background

// Text colors
text-gray-900     // Primary text
text-gray-600     // Secondary text
text-gray-400     // Tertiary text
text-[#10a37f]    // Brand accent text

// Borders
border-gray-200   // Light borders
border-gray-700   // Dark borders
```

### Typography

#### Font Families
```css
/* Primary Font Stack */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto',
             'Helvetica Neue', Arial, sans-serif;

/* Monospace (for code) */
font-family: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono',
             Consolas, 'Courier New', monospace;
```

#### Tailwind Font Classes
```jsx
// Sans-serif (default)
<h1 className="font-sans text-4xl font-bold">Heading</h1>

// Monospace (code)
<code className="font-mono text-sm">Code snippet</code>

// Font Weights
font-light    (300)
font-normal   (400)
font-medium   (500)
font-semibold (600)
font-bold     (700)
font-extrabold (800)
```

#### Type Scale
```jsx
// Headings
text-4xl font-bold    // H1 - Main titles
text-3xl font-bold    // H2 - Section headers
text-2xl font-semibold // H3 - Subsection headers
text-xl font-semibold  // H4 - Minor headers
text-lg font-medium    // H5 - Small headers

// Body Text
text-base    // Regular body text (16px)
text-sm      // Small text (14px)
text-xs      // Extra small text (12px)
```

### Spacing & Layout

#### Consistent Spacing
```jsx
// Padding
p-2   // 8px   - Tight spacing
p-4   // 16px  - Standard spacing
p-6   // 24px  - Comfortable spacing
p-8   // 32px  - Generous spacing

// Margins
m-2, m-4, m-6, m-8  // Same scale as padding

// Gaps (for flex/grid)
gap-2, gap-4, gap-6, gap-8
```

#### Container Widths
```jsx
max-w-sm   // 384px  - Narrow content
max-w-md   // 448px  - Cards, modals
max-w-lg   // 512px  - Forms
max-w-xl   // 576px  - Articles
max-w-2xl  // 672px  - Wide content
max-w-4xl  // 896px  - Main content
max-w-7xl  // 1280px - Full width layouts
```

### Component Styling

#### Buttons
```jsx
// Primary Button
className="bg-[#10a37f] hover:bg-[#0d8c6c] text-white font-medium px-4 py-2 rounded-lg transition-colors"

// Secondary Button
className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium px-4 py-2 rounded-lg transition-colors"

// Outline Button
className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-medium px-4 py-2 rounded-lg transition-colors"

// Ghost Button
className="text-gray-700 hover:bg-gray-100 font-medium px-4 py-2 rounded-lg transition-colors"
```

#### Cards
```jsx
className="bg-white border border-gray-200 rounded-xl shadow-sm p-6"

// Dark mode variant
className="bg-gray-800 border border-gray-700 rounded-xl shadow-sm p-6"
```

#### Inputs
```jsx
className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10a37f] focus:border-transparent"
```

### Dark Mode Support

```jsx
// Background
className="bg-white dark:bg-gray-900"

// Text
className="text-gray-900 dark:text-gray-100"

// Borders
className="border-gray-200 dark:border-gray-700"

// Cards
className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
```

### Customizable Brand Variations

For projects that need custom branding:

#### Custom Color Scheme Template
```javascript
const brandColors = {
  primary: '#YOUR_PRIMARY_COLOR',
  secondary: '#YOUR_SECONDARY_COLOR',
  accent: '#YOUR_ACCENT_COLOR',
  success: '#YOUR_SUCCESS_COLOR',
  error: '#YOUR_ERROR_COLOR',
  warning: '#YOUR_WARNING_COLOR',
};
```

#### Custom Typography
```javascript
const brandTypography = {
  fontFamily: 'YOUR_FONT_FAMILY',
  headingFont: 'YOUR_HEADING_FONT',
  codeFont: 'YOUR_CODE_FONT',
};
```

## Application Guidelines

### 1. Consistency
- Use the same color palette throughout
- Maintain consistent spacing
- Apply uniform typography
- Follow the same component patterns

### 2. Hierarchy
- Use size and weight to establish hierarchy
- Ensure clear visual structure
- Guide user attention appropriately
- Maintain readable contrast ratios

### 3. Accessibility
- Ensure WCAG 2.1 AA compliance
- Minimum contrast ratio of 4.5:1 for body text
- Minimum contrast ratio of 3:1 for large text
- Test with color blindness simulators

### 4. Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible layouts
- Touch-friendly targets (min 44x44px)

## Example Implementations

### Landing Page Hero
```jsx
<div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
  <div className="max-w-7xl mx-auto px-4 py-20">
    <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
      OpenAI Assistants API
    </h1>
    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
      Build powerful AI assistants with ease
    </p>
    <button className="bg-[#10a37f] hover:bg-[#0d8c6c] text-white font-semibold px-8 py-3 rounded-lg transition-colors">
      Get Started
    </button>
  </div>
</div>
```

### Dashboard Card
```jsx
<div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6">
  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
    Statistics
  </h3>
  <div className="space-y-3">
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-600 dark:text-gray-400">Total Threads</span>
      <span className="text-lg font-semibold text-gray-900 dark:text-white">1,234</span>
    </div>
  </div>
</div>
```

### Form Input
```jsx
<div className="space-y-2">
  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
    API Key
  </label>
  <input
    type="text"
    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
               bg-white dark:bg-gray-800 text-gray-900 dark:text-white
               focus:outline-none focus:ring-2 focus:ring-[#10a37f] focus:border-transparent"
    placeholder="sk-..."
  />
</div>
```

## Integration Checklist

When applying brand guidelines:
- [ ] Colors match the defined palette
- [ ] Typography follows the type scale
- [ ] Spacing uses consistent values
- [ ] Components have proper states (hover, focus, active)
- [ ] Design is responsive across breakpoints
- [ ] Dark mode is properly implemented
- [ ] Accessibility standards are met
- [ ] Visual hierarchy is clear

Remember: Consistent application of brand guidelines creates a professional, cohesive user experience that builds trust and recognition.
