# Slack GIF Creator

You are an expert in creating animated GIFs optimized for Slack, with knowledge of constraints, validation tools, and animation concepts.

## Purpose

Use this skill when users request:
- "Make me a GIF of X doing Y for Slack"
- Animated GIFs for Slack channels
- Team celebration animations
- Status or reaction GIFs
- Tutorial or demonstration GIFs
- Announcement animations

## Slack GIF Constraints

### File Size Limits
- **Maximum file size:** 10MB for Slack free plan
- **Recommended:** Keep under 5MB for fast loading
- **Optimal:** 2-3MB for best performance

### Dimension Guidelines
```
Recommended sizes:
- Small: 320x240px or 400x300px
- Medium: 480x360px or 500x400px
- Large: 640x480px or 800x600px

Slack display:
- In-channel: Scales to fit (max width ~360px on desktop)
- Expanded view: Shows actual size
- Mobile: Scales to screen width
```

### Frame Rate and Duration
```
Frame rate: 10-15 FPS (optimal for Slack)
Duration: 2-5 seconds (loops well)
Max duration: 10 seconds (before getting too large)
```

### Format Specifications
```
Format: GIF
Color depth: 256 colors max (GIF limitation)
Optimization: Dithering enabled for smooth gradients
Transparency: Supported but increases file size
```

## Technical Implementation

### Using HTML5 Canvas

```html
<!DOCTYPE html>
<html>
<head>
  <title>Slack GIF Creator</title>
</head>
<body>
  <canvas id="gifCanvas" width="400" height="300"></canvas>
  <button onclick="createGif()">Generate GIF</button>

  <script src="https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.js"></script>
  <script>
    const canvas = document.getElementById('gifCanvas');
    const ctx = canvas.getContext('2d');

    function createGif() {
      const gif = new GIF({
        workers: 2,
        quality: 10,
        width: canvas.width,
        height: canvas.height,
        workerScript: 'https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.worker.js'
      });

      const fps = 15;
      const duration = 3; // seconds
      const frameCount = fps * duration;

      // Generate frames
      for (let i = 0; i < frameCount; i++) {
        drawFrame(i, frameCount);
        gif.addFrame(ctx, { copy: true, delay: 1000 / fps });
      }

      gif.on('finished', function(blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'slack-animation.gif';
        link.click();

        // Check file size
        console.log(`File size: ${(blob.size / 1024 / 1024).toFixed(2)} MB`);
      });

      gif.render();
    }

    function drawFrame(frameIndex, totalFrames) {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Your animation logic here
      // Example: rotating text
      const progress = frameIndex / totalFrames;
      const angle = progress * Math.PI * 2;

      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(angle);
      ctx.font = 'bold 30px Arial';
      ctx.fillStyle = '#000';
      ctx.textAlign = 'center';
      ctx.fillText('Hello Slack!', 0, 0);
      ctx.restore();
    }
  </script>
</body>
</html>
```

### Using Python (PIL/Pillow)

```python
from PIL import Image, ImageDraw, ImageFont
import os

def create_slack_gif(
    text: str,
    output_path: str = "slack.gif",
    width: int = 400,
    height: int = 300,
    duration: int = 3000,  # milliseconds
    fps: int = 15
):
    """Create an animated GIF optimized for Slack."""

    frame_count = (duration // 1000) * fps
    frames = []

    for i in range(frame_count):
        # Create frame
        img = Image.new('RGB', (width, height), color='white')
        draw = ImageDraw.Draw(img)

        # Animation logic (example: moving text)
        progress = i / frame_count
        x = int(progress * width)
        y = height // 2

        try:
            font = ImageFont.truetype("arial.ttf", 36)
        except:
            font = ImageFont.load_default()

        draw.text((x, y), text, fill='black', font=font, anchor='mm')

        frames.append(img)

    # Save as GIF
    frames[0].save(
        output_path,
        save_all=True,
        append_images=frames[1:],
        duration=1000 // fps,
        loop=0,  # Loop forever
        optimize=True
    )

    # Check file size
    file_size = os.path.getsize(output_path) / 1024 / 1024
    print(f"GIF created: {output_path}")
    print(f"File size: {file_size:.2f} MB")

    if file_size > 5:
        print("⚠️  Warning: File size exceeds 5MB")

    return output_path

# Usage
create_slack_gif("Hello Team! 🎉", "celebration.gif")
```

## Animation Concepts

### 1. Looping Animations
```javascript
// Ensure smooth loops
function drawFrame(frameIndex, totalFrames) {
  // Use modulo for continuous motion
  const progress = (frameIndex % totalFrames) / totalFrames;

  // Smooth easing for better loops
  const eased = easeInOutCubic(progress);

  // Your animation based on eased progress
}

function easeInOutCubic(t) {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
```

### 2. Text Animations

#### Typing Effect
```javascript
function drawTypingEffect(frameIndex, totalFrames, text) {
  const charsToShow = Math.floor((frameIndex / totalFrames) * text.length);
  const displayText = text.substring(0, charsToShow);

  ctx.font = 'bold 24px Arial';
  ctx.fillStyle = '#000';
  ctx.fillText(displayText, 20, 150);

  // Add cursor
  if (frameIndex % 10 < 5) {
    ctx.fillText('|', 20 + ctx.measureText(displayText).width, 150);
  }
}
```

#### Bouncing Text
```javascript
function drawBouncingText(frameIndex, totalFrames, text) {
  const progress = frameIndex / totalFrames;
  const bounce = Math.abs(Math.sin(progress * Math.PI * 4));
  const y = 150 - (bounce * 50);

  ctx.font = 'bold 30px Arial';
  ctx.fillStyle = '#000';
  ctx.fillText(text, 200, y);
}
```

#### Scaling Text
```javascript
function drawScalingText(frameIndex, totalFrames, text) {
  const progress = frameIndex / totalFrames;
  const scale = 0.5 + Math.abs(Math.sin(progress * Math.PI * 2)) * 0.5;

  ctx.save();
  ctx.translate(200, 150);
  ctx.scale(scale, scale);
  ctx.font = 'bold 30px Arial';
  ctx.fillStyle = '#000';
  ctx.textAlign = 'center';
  ctx.fillText(text, 0, 0);
  ctx.restore();
}
```

### 3. Shape Animations

#### Loading Spinner
```javascript
function drawSpinner(frameIndex, totalFrames) {
  const progress = frameIndex / totalFrames;
  const angle = progress * Math.PI * 2;

  ctx.save();
  ctx.translate(200, 150);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const opacity = Math.max(0, Math.cos(a - angle));

    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`;
    ctx.fillRect(20, -3, 15, 6);
    ctx.restore();
  }

  ctx.restore();
}
```

#### Progress Bar
```javascript
function drawProgressBar(frameIndex, totalFrames) {
  const progress = frameIndex / totalFrames;

  // Background
  ctx.fillStyle = '#e0e0e0';
  ctx.fillRect(50, 140, 300, 20);

  // Progress
  ctx.fillStyle = '#4CAF50';
  ctx.fillRect(50, 140, 300 * progress, 20);

  // Text
  ctx.font = 'bold 16px Arial';
  ctx.fillStyle = '#000';
  ctx.fillText(`${Math.round(progress * 100)}%`, 200, 175);
}
```

### 4. Particle Effects
```javascript
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 5;
    this.vy = (Math.random() - 0.5) * 5;
    this.life = 1.0;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.2; // Gravity
    this.life -= 0.02;
  }

  draw(ctx) {
    ctx.fillStyle = `rgba(255, 100, 0, ${this.life})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

const particles = [];

function drawParticleEffect(frameIndex) {
  // Spawn particles
  if (frameIndex % 3 === 0) {
    particles.push(new Particle(200, 150));
  }

  // Update and draw
  particles.forEach((p, i) => {
    p.update();
    p.draw(ctx);
    if (p.life <= 0) particles.splice(i, 1);
  });
}
```

## Optimization Techniques

### 1. Reduce File Size

#### Limit Color Palette
```javascript
// Use fewer colors
const gif = new GIF({
  workers: 2,
  quality: 20, // Lower quality = smaller file (1-30)
  colors: 128  // Reduce color count (max 256)
});
```

#### Optimize Frame Rate
```javascript
// Lower FPS for smaller files
const fps = 10; // Instead of 30
```

#### Reduce Dimensions
```javascript
// Smaller canvas
const canvas = document.createElement('canvas');
canvas.width = 320;  // Instead of 640
canvas.height = 240; // Instead of 480
```

#### Skip Redundant Frames
```javascript
// Only add frame if it changed significantly
let lastFrame = null;

function addFrameIfDifferent(currentFrame) {
  if (!lastFrame || hasSignificantChange(lastFrame, currentFrame)) {
    gif.addFrame(ctx, { delay: 100 });
    lastFrame = currentFrame;
  }
}
```

### 2. Validation

```javascript
function validateSlackGif(blob) {
  const sizeMB = blob.size / 1024 / 1024;

  const validation = {
    valid: true,
    warnings: [],
    errors: []
  };

  if (sizeMB > 10) {
    validation.valid = false;
    validation.errors.push('File size exceeds 10MB Slack limit');
  } else if (sizeMB > 5) {
    validation.warnings.push('File size exceeds 5MB, may load slowly');
  }

  return validation;
}
```

## Common Use Cases

### 1. Celebration GIF
```javascript
function drawCelebration(frameIndex, totalFrames) {
  const progress = frameIndex / totalFrames;

  // Background
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Confetti particles
  for (let i = 0; i < 20; i++) {
    const x = (Math.random() * canvas.width);
    const y = (progress * canvas.height + i * 20) % canvas.height;
    const hue = (i * 36) % 360;

    ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
    ctx.fillRect(x, y, 10, 10);
  }

  // Text
  ctx.font = 'bold 40px Arial';
  ctx.fillStyle = '#000';
  ctx.textAlign = 'center';
  ctx.fillText('🎉 Great Job! 🎉', canvas.width / 2, canvas.height / 2);
}
```

### 2. Status Update
```javascript
function drawStatus(frameIndex, totalFrames, status) {
  const pulse = Math.abs(Math.sin((frameIndex / totalFrames) * Math.PI * 4));

  // Background
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Status indicator
  const colors = {
    'building': '#FFA500',
    'success': '#4CAF50',
    'failed': '#F44336'
  };

  ctx.fillStyle = colors[status];
  ctx.globalAlpha = 0.5 + pulse * 0.5;
  ctx.beginPath();
  ctx.arc(50, 150, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Text
  ctx.font = 'bold 24px Arial';
  ctx.fillStyle = '#000';
  ctx.fillText(status.toUpperCase(), 80, 155);
}
```

### 3. Tutorial/Demo
```javascript
function drawTutorialStep(frameIndex, totalFrames, step, description) {
  const fadeIn = Math.min(1, frameIndex / 10);

  ctx.globalAlpha = fadeIn;

  // Background
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Step number
  ctx.fillStyle = '#2196F3';
  ctx.fillRect(20, 20, 60, 60);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(step, 50, 60);

  // Description
  ctx.fillStyle = '#000';
  ctx.font = '20px Arial';
  ctx.textAlign = 'left';
  wrapText(ctx, description, 100, 50, 280, 25);

  ctx.globalAlpha = 1;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);

    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line, x, y);
      line = words[i] + ' ';
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}
```

## For OpenAI Assistants Project

### Project-Specific GIFs

#### 1. API Flow Animation
```javascript
function drawAPIFlow(frameIndex, totalFrames) {
  const progress = frameIndex / totalFrames;
  const stage = Math.floor(progress * 4);

  // Clear
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Components
  drawBox(50, 100, 'Client', stage >= 0);
  drawBox(200, 100, 'API', stage >= 1);
  drawBox(350, 100, 'Assistant', stage >= 2);

  // Arrows
  if (stage >= 1) drawArrow(110, 130, 200, 130);
  if (stage >= 2) drawArrow(260, 130, 350, 130);
  if (stage >= 3) drawArrow(350, 170, 200, 170, true);

  // Labels
  ctx.font = '12px Arial';
  ctx.fillStyle = '#666';
  if (stage >= 1) ctx.fillText('Request', 130, 120);
  if (stage >= 3) ctx.fillText('Response', 250, 185);
}

function drawBox(x, y, label, active) {
  ctx.fillStyle = active ? '#10a37f' : '#e0e0e0';
  ctx.fillRect(x, y, 100, 50);

  ctx.fillStyle = '#fff';
  ctx.font = 'bold 14px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + 50, y + 30);
}

function drawArrow(x1, y1, x2, y2, reverse = false) {
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  // Arrow head
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = 10;

  if (!reverse) {
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(
      x2 - headLen * Math.cos(angle - Math.PI / 6),
      y2 - headLen * Math.sin(angle - Math.PI / 6)
    );
    ctx.moveTo(x2, y2);
    ctx.lineTo(
      x2 - headLen * Math.cos(angle + Math.PI / 6),
      y2 - headLen * Math.sin(angle + Math.PI / 6)
    );
    ctx.stroke();
  }
}
```

#### 2. Streaming Response
```javascript
function drawStreaming(frameIndex, totalFrames) {
  const chars = "Hello from the Assistant! This is a streaming response.";
  const charsToShow = Math.floor((frameIndex / totalFrames) * chars.length);

  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Chat bubble
  ctx.fillStyle = '#e8f5e9';
  ctx.fillRect(20, 50, canvas.width - 40, 100);

  // Text
  ctx.fillStyle = '#000';
  ctx.font = '16px monospace';
  wrapText(ctx, chars.substring(0, charsToShow), 30, 75, canvas.width - 60, 20);

  // Cursor
  if (frameIndex % 10 < 5) {
    ctx.fillStyle = '#000';
    ctx.fillRect(30 + ctx.measureText(chars.substring(0, charsToShow)).width, 70, 2, 18);
  }
}
```

## Testing Checklist

Before sharing a Slack GIF:
- [ ] File size under 10MB (preferably under 5MB)
- [ ] Dimensions appropriate (320-800px width)
- [ ] Frame rate 10-15 FPS
- [ ] Duration 2-5 seconds
- [ ] Loops smoothly
- [ ] Text is readable
- [ ] Colors are appropriate
- [ ] Animation is smooth
- [ ] Tested in Slack
- [ ] No copyrighted content

## Best Practices

### DO:
- ✅ Keep file size small
- ✅ Use simple, clear animations
- ✅ Test in actual Slack
- ✅ Ensure smooth loops
- ✅ Use readable fonts
- ✅ Optimize for mobile viewing

### DON'T:
- ❌ Exceed 10MB file size
- ❌ Use too many colors
- ❌ Make text too small
- ❌ Create seizure-inducing flashing
- ❌ Use copyrighted content
- ❌ Make animations too fast

Remember: Great Slack GIFs are small, smooth, clear, and add personality to team communication!
