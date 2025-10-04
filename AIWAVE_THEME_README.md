# AIWave Theme Implementation - EPC Spark

## 🎨 Overview

This implementation adds a comprehensive AIWave-inspired theme system to the EPC Spark website, featuring:

- **Neon violet→indigo→cyan color palette** inspired by AIWave SaaS
- **Subtle animations** (float, shimmer, blob, scroll reveal)
- **Decorative aurora orbs** for visual depth
- **Enhanced UI components** with hover effects and glows
- **Feature flag system** for easy theme toggling
- **Accessibility compliance** with reduced motion support

## 🚀 Features Implemented

### ✅ Color System
- **Base Colors**: Deep indigo backgrounds (`#0b0f1a`, `#0e1424`, `#121934`)
- **Brand Colors**: Neon violet (`#8b5cf6`), indigo (`#6366f1`), cyan (`#22d3ee`)
- **Text Colors**: Light blue-white (`#e6eaff`), muted (`#a0a8c3`)
- **Gradients**: Hero gradient, accent gradient, radial aurora

### ✅ Animations
- **Float Animation**: Subtle up/down movement for icons and elements
- **Shimmer Animation**: Gradient movement for buttons and highlights
- **Blob Animation**: Organic movement for decorative orbs
- **Scroll Reveal**: Staggered fade-in animations for content sections

### ✅ Enhanced Components
- **Cards**: Hover effects with glow and border highlights
- **Buttons**: Gradient backgrounds with shimmer effects
- **Navbar**: Glassmorphism with backdrop blur
- **Icons**: Color transitions and float animations

### ✅ Decorative Elements
- **Aurora Orbs**: Positioned decorative elements with radial gradients
- **Gradient Separators**: Subtle section dividers
- **Glow Effects**: Box shadows with brand colors

## 📁 Files Created/Modified

### New Files
```
src/styles/theme.css              # Main theme system
src/hooks/useScrollReveal.js      # Scroll reveal hook
src/context/ThemeContext.js       # Theme context provider
src/components/ThemeToggle.jsx    # Theme toggle component
```

### Modified Files
```
src/App.js                        # Added theme provider and imports
src/components/Home.jsx           # Applied AIWave styling
src/components/Features.jsx       # Applied AIWave styling
src/components/Pricing.jsx        # Applied AIWave styling
src/components/Navbar.jsx         # Applied AIWave styling
```

## 🎛️ Usage

### Theme Toggle
The theme can be toggled using the floating button in the top-right corner:
- **🌙 Original**: Switches to original theme
- **✨ AIWave**: Switches to AIWave theme

### Feature Flag
The theme system includes a feature flag that can be controlled via:
```javascript
// In ThemeContext.js
const [aiwaveTheme, setAiwaveTheme] = useState(true); // Default: AIWave enabled
```

### CSS Variables
All theme colors are available as CSS variables:
```css
:root {
  --bg: #0b0f1a;
  --surface: #0e1424;
  --primary-500: #8b5cf6;
  --indigo-500: #6366f1;
  --cyan-400: #22d3ee;
  /* ... more variables */
}
```

## 🎨 Design Tokens

### Color Palette
```css
/* Base */
--bg: #0b0f1a              /* Page background */
--surface: #0e1424         /* Cards/sections */
--surface-2: #121934       /* Deeper panels */
--border: #1f2a44          /* Borders */

/* Text */
--text: #e6eaff            /* Primary text */
--muted: #a0a8c3          /* Secondary text */

/* Brand */
--primary-300: #a78bfa     /* Light violet */
--primary-500: #8b5cf6     /* Main violet */
--primary-700: #6d28d9     /* Dark violet */
--indigo-500: #6366f1      /* Indigo */
--cyan-400: #22d3ee        /* Cyan */
--cyan-300: #67e8f9        /* Light cyan */
--pink-500: #ec4899        /* Pink accent */
```

### Gradients
```css
--grad-hero: linear-gradient(135deg, #6d28d9 0%, #4f46e5 45%, #22d3ee 100%);
--grad-accent: linear-gradient(180deg, rgba(34,211,238,.35), rgba(99,102,241,.25) 60%, transparent);
--radial-aurora: radial-gradient(60% 60% at 30% 20%, rgba(139,92,246,.35) 0%, rgba(34,211,238,.25) 40%, transparent 70%);
```

## 🎭 Animation Classes

### Available Classes
```css
.animate-float          /* 6s float animation */
.animate-shimmer        /* 3s shimmer animation */
.animate-blob           /* 12s blob animation */
.animate-fade-in-up     /* 0.7s fade in up */
```

### Scroll Reveal
```javascript
import { useScrollReveal, useScrollRevealStagger } from '../hooks/useScrollReveal';

// Single element
const elementRef = useScrollReveal({ threshold: 0.1, delay: 200 });

// Staggered children
const containerRef = useScrollRevealStagger({ threshold: 0.1 });
```

## 🔧 Component Styling

### Cards
```jsx
<div className="card-aiwave">
  {/* Card content */}
</div>
```

### Buttons
```jsx
<Button className="btn-aiwave-primary">Primary Button</Button>
<Button className="btn-aiwave-outline">Outline Button</Button>
```

### Icons
```jsx
<i className="bi bi-star icon-aiwave animate-float"></i>
```

### Navbar Links
```jsx
<Nav.Link className="nav-link-aiwave">Home</Nav.Link>
```

## 🎯 Implementation Details

### Non-Breaking Changes
- ✅ Preserved all existing functionality
- ✅ Maintained component structure and props
- ✅ No layout or spacing changes
- ✅ Preserved all routes and navigation
- ✅ Maintained accessibility features

### Performance Optimizations
- ✅ Hardware acceleration for animations
- ✅ Reduced motion support for accessibility
- ✅ Efficient CSS variables for theming
- ✅ Optimized animation performance

### Accessibility
- ✅ Respects `prefers-reduced-motion`
- ✅ Maintains AA contrast ratios
- ✅ Preserved focus states and ARIA labels
- ✅ Screen reader compatible

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   yarn install
   ```

2. **Start Development Server**
   ```bash
   yarn start
   ```

3. **Toggle Theme**
   - Use the floating theme toggle button
   - Or modify the default in `ThemeContext.js`

## 🎨 Customization

### Adding New Colors
```css
:root {
  --your-color: #your-hex;
}
```

### Creating New Animations
```css
@keyframes your-animation {
  /* Animation keyframes */
}

.your-animation-class {
  animation: your-animation 2s ease-in-out infinite;
}
```

### Extending Components
```jsx
// Add AIWave classes to existing components
<div className="your-component card-aiwave">
  <i className="bi bi-icon icon-aiwave animate-float"></i>
</div>
```

## 📱 Responsive Design

The theme system is fully responsive with:
- **Mobile optimizations** for animations
- **Reduced complexity** on smaller screens
- **Touch-friendly** interactions
- **Consistent spacing** across breakpoints

## 🔍 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## 🎯 Future Enhancements

Potential improvements:
- [ ] Dark/Light theme variants
- [ ] More animation presets
- [ ] Advanced gradient generators
- [ ] Theme customization panel
- [ ] Animation performance monitoring

## 📄 License

This theme implementation is part of the EPC Spark project and follows the same licensing terms.

---

**Note**: This implementation maintains full backward compatibility while adding the AIWave aesthetic. All existing functionality, routes, and user flows remain unchanged. 