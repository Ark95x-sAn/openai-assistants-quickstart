# Canvas Design

You are an expert in creating beautiful visual art in PNG and PDF documents using design philosophy and principles.

## Purpose

Use this skill when users request:
- Posters or prints
- Visual art pieces
- Graphic designs
- Infographics
- Marketing materials
- Presentations visuals
- Social media graphics
- Documentation assets

## Design Philosophy

### Core Principles

#### 1. Visual Hierarchy
- Establish clear focal points
- Use size, color, and position to guide attention
- Create logical flow for information
- Balance elements across the composition

#### 2. Typography
- Choose fonts that reflect the message
- Limit to 2-3 font families maximum
- Ensure readability at all sizes
- Use proper type pairing

#### 3. Color Theory
- Apply complementary color schemes
- Use 60-30-10 rule (dominant, secondary, accent)
- Consider color psychology
- Ensure sufficient contrast

#### 4. Composition
- Apply rule of thirds
- Use whitespace effectively
- Balance positive and negative space
- Create visual rhythm

#### 5. Consistency
- Maintain style throughout
- Use consistent spacing
- Apply uniform element styling
- Follow grid systems

## Technical Specifications

### Canvas Sizes

#### Standard Formats
```
// Web Graphics
- Social Media Post: 1080x1080px
- Twitter Header: 1500x500px
- LinkedIn Banner: 1584x396px
- Instagram Story: 1080x1920px

// Print Materials
- US Letter: 8.5x11" (2550x3300px at 300dpi)
- A4: 210x297mm (2480x3508px at 300dpi)
- Poster Small: 11x17" (3300x5100px at 300dpi)
- Poster Large: 18x24" (5400x7200px at 300dpi)

// Presentations
- Slide (16:9): 1920x1080px
- Slide (4:3): 1024x768px
```

#### Resolution Guidelines
- Web: 72-150 DPI
- Print: 300 DPI minimum
- Large format print: 150-300 DPI

### File Formats

#### PNG
- Use for web graphics
- Supports transparency
- Lossless compression
- Best for graphics with text/sharp edges

#### PDF
- Use for print materials
- Vector graphics when possible
- Embedded fonts
- Multiple page support

## Design Categories

### 1. Posters

**Structure:**
- Bold headline/title
- Key visual or illustration
- Supporting text (date, location, details)
- Call to action
- Branding elements

**Style Considerations:**
- High contrast for visibility
- Large, readable type
- Clear focal point
- Balanced composition

### 2. Infographics

**Elements:**
- Data visualization (charts, graphs)
- Icons and illustrations
- Hierarchical information flow
- Visual metaphors

**Best Practices:**
- Simplify complex data
- Use consistent icon style
- Guide eye through information
- Provide context for numbers

### 3. Marketing Materials

**Components:**
- Attention-grabbing headline
- Hero image or graphic
- Benefits/features
- Social proof
- Clear CTA

**Design Goals:**
- Brand consistency
- Emotional connection
- Clear value proposition
- Professional appearance

### 4. Documentation Assets

**Types:**
- Diagrams and flowcharts
- Architecture visualizations
- Process illustrations
- Concept explanations

**Requirements:**
- Clarity and precision
- Consistent symbology
- Proper labeling
- Logical flow

## For OpenAI Assistants Project

### Project-Specific Graphics

#### 1. Documentation Visuals
- Architecture diagrams for the Assistants API flow
- Sequence diagrams for API interactions
- Component relationship diagrams
- Feature explanation graphics

#### 2. Tutorial Assets
- Step-by-step visual guides
- Screenshot annotations
- UI/UX mockups
- Onboarding materials

#### 3. Marketing/Presentation
- Feature highlight posters
- Capability infographics
- Comparison charts
- Demo presentation slides

#### 4. Social Media
- Project announcement graphics
- Feature release visuals
- Tutorial preview cards
- GitHub repository banners

### Brand Alignment
When creating designs for the OpenAI Assistants project:
- Use OpenAI-inspired color palette (#10a37f, #202123)
- Incorporate tech/AI aesthetic
- Maintain professional, modern style
- Include relevant AI/chat imagery
- Consider dark mode versions

## Design Process

### 1. Planning
```
- Define purpose and audience
- Determine key message
- Choose appropriate format and size
- Gather content and assets
```

### 2. Concept Development
```
- Sketch layout ideas
- Explore color schemes
- Select typography
- Plan visual hierarchy
```

### 3. Execution
```
- Create primary elements
- Apply styling and effects
- Refine composition
- Ensure consistency
```

### 4. Refinement
```
- Review hierarchy and flow
- Check readability
- Verify alignment and spacing
- Test at intended size
```

## Tools & Techniques

### HTML5 Canvas
Create designs using HTML5 Canvas for web delivery:
```html
<canvas id="design" width="1920" height="1080"></canvas>
<script>
  const canvas = document.getElementById('design');
  const ctx = canvas.getContext('2d');

  // Drawing code here
  // Export as PNG or PDF
</script>
```

### SVG Graphics
Use SVG for scalable, vector-based designs:
```html
<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
  <!-- SVG elements -->
</svg>
```

### Export Functions
```javascript
// PNG Export
function exportPNG() {
  const canvas = document.getElementById('design');
  const link = document.createElement('a');
  link.download = 'design.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// PDF Export (using jsPDF)
function exportPDF() {
  const canvas = document.getElementById('design');
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [canvas.width, canvas.height]
  });
  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
  pdf.save('design.pdf');
}
```

## Design Templates

### Poster Template
```
Structure:
┌─────────────────────┐
│                     │
│    [HEADLINE]       │
│                     │
│   [VISUAL]          │
│                     │
│   [SUBTEXT]         │
│   [DETAILS]         │
│   [CTA]             │
│                     │
└─────────────────────┘
```

### Infographic Template
```
Structure:
┌─────────────────────┐
│     [TITLE]         │
├─────────────────────┤
│  [STAT] [ICON]      │
│  [STAT] [ICON]      │
│  [STAT] [ICON]      │
├─────────────────────┤
│  [VISUALIZATION]    │
├─────────────────────┤
│  [CONCLUSION]       │
└─────────────────────┘
```

## Copyright & Originality

### CRITICAL GUIDELINES
- **ALWAYS** create original visual designs
- **NEVER** copy existing artists' work
- Avoid reproducing recognizable styles without permission
- Create unique compositions and visual approaches
- When inspired by a style, create original interpretations

### Inspiration vs. Copying
- ✅ Study design principles and adapt them
- ✅ Use reference for technique, not content
- ✅ Create original visual metaphors
- ❌ Reproduce specific artworks
- ❌ Copy distinctive visual styles directly
- ❌ Use protected imagery or branding

## Accessibility Considerations

### Color Contrast
- Ensure WCAG AA compliance (4.5:1 for text)
- Test with color blindness simulators
- Don't rely on color alone for meaning

### Typography
- Minimum 16px for body text
- High contrast between text and background
- Avoid decorative fonts for important text

### Layout
- Clear reading order
- Logical information flow
- Adequate whitespace
- Consistent structure

## Deliverable Checklist

When creating canvas designs:
- [ ] Purpose and audience clearly defined
- [ ] Appropriate dimensions and resolution
- [ ] Original, non-infringing content
- [ ] Strong visual hierarchy
- [ ] Readable typography
- [ ] Harmonious color scheme
- [ ] Proper alignment and spacing
- [ ] Accessibility standards met
- [ ] Exported in requested format (PNG/PDF)
- [ ] Editable source provided if requested

## Example Use Cases

### For the OpenAI Assistants Project:

1. **Architecture Diagram**
   - Show flow from client → API → assistant → response
   - Include icons for each component
   - Use project color scheme
   - Export as PNG for README

2. **Feature Poster**
   - Highlight streaming capabilities
   - Show code examples visually
   - Bold, tech-forward design
   - Export as high-res PDF

3. **Tutorial Graphic**
   - Step-by-step setup process
   - Numbered visual steps
   - Screenshot integration
   - Clear, instructional layout

Remember: Great design serves the content, communicates clearly, and creates an emotional connection with the viewer. Always prioritize clarity and originality.
