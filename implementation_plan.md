# Implementation Plan

## Overview
Redesign the NETWING single-file HTML website into a modern, multi-file website (separate HTML, CSS, and JS files) with enhanced dark/black theme styling and contemporary animations including scroll-triggered effects, micro-interactions, parallax elements, animated counters, and 3D hover effects.

The current website is a 2,608-line single HTML file with inline CSS and JavaScript, serving a South African web development company. It features a dark theme with sections for hero, stats, services, process, why-choose-us, testimonials, pricing, contact, and footer. The redesign modernizes the visual design while preserving all existing functionality (WhatsApp button, chatbot, popup modal, mobile menu, contact form, smooth scrolling) and significantly enhances the animation experience.

## Types
No new type system is introduced (this is a static HTML/CSS/JS website). The redesign focuses on CSS custom properties (variables) for theming, CSS class-based animation triggers, and JavaScript DOM manipulation. Key data structures include:
- CSS Variables: Enhanced color palette with additional accent gradients, animation timing variables, and shadow definitions
- Animation trigger classes: `.animate-on-scroll`, `.stagger-children`, `.parallax`
- JavaScript configuration objects for animation settings (thresholds, delays, durations)

## Files

### New Files to Create:
1. **`Net-Wing/css/style.css`** — All CSS styles extracted from the inline `<style>` block, enhanced with modern animations, improved dark theme styling, and responsive design
2. **`Net-Wing/js/main.js`** — All JavaScript functionality extracted from the inline `<script>` block, enhanced with modern animation logic, animated counters, and staggered scroll animations
3. **`Net-Wing/css/animate.css`** — Custom CSS animation keyframes and utility classes for modern animations (fadeInUp, fadeDown, scaleIn, slideInLeft, slideInRight, textReveal, gradientShift, etc.)

### Existing Files to Modify:
1. **`Net-Wing/index.html`** — Refactor to reference external CSS/JS files, restructure HTML for animation triggers, add animation data attributes, clean up inline styles, and update section markup for modern layout

### Files to Delete:
- None (the original `index.html` will be overwritten with the refactored version)

### Configuration File Updates:
1. **`Net-Wing/_headers`** — No changes needed (security headers remain the same)

## Functions

### New Functions (in `js/main.js`):
1. **`initScrollAnimations()`** — Initializes Intersection Observer to trigger animations on scroll with staggered delays for child elements
2. **`animateCounter(element, target, duration)`** — Animates numeric counters from 0 to target value with easing
3. **`initParallax()`** — Sets up parallax scrolling effect for hero background elements
4. **`initTextReveal()`** — Animates text character-by-character or word-by-word for hero headlines
5. **`initGradientShift()`** — Animates CSS gradient background shifts for hero section
6. **`initStaggerAnimations()`** — Applies staggered animation delays to grid/list children
7. **`initMouseParallax()`** — Creates subtle 3D parallax effect on mouse move for hero image
8. **`createParticles()`** — Generates floating particle background elements for hero section

### Modified Functions (moved from inline to `js/main.js`):
1. **`loadCustomLogo()`** — Same logic, moved to external file, improved error handling
2. **`hideInstructions()`** — Same logic, moved to external file
3. **`setLogoUrl(url)`** — Same logic, moved to external file
4. **DOM event listeners** — Mobile menu toggle, smooth scrolling, form submission, popup modal, chatbot — all moved to external file with enhanced animation callbacks

### Removed Functions:
- None (all existing functions are preserved and enhanced)

## Classes

### New CSS Classes (in `css/style.css` and `css/animate.css`):
1. **`.animate-on-scroll`** — Base class for scroll-triggered animations; starts hidden, becomes visible when intersecting
2. **`.stagger-children`** — Parent class that applies incremental animation delays to child elements
3. **`.parallax-element`** — Elements with parallax scrolling behavior
4. **`.gradient-shift`** — Background with animated gradient color shifts
5. **`.text-reveal`** — Text that animates in with character/word stagger
6. **`.counter`** — Elements with animated numeric counters
7. **`.tilt-card`** — Cards with 3D tilt effect on mouse hover
8. **`.btn-ripple`** — Buttons with ripple click effect
9. **`.section-divider`** — Animated diagonal section dividers
10. **`.glass-card`** — Cards with glassmorphism effect (frosted glass)
11. **`.pulse-glow`** — Elements with pulsing glow animation
12. **`.floating`** — Elements with continuous floating animation

### Modified CSS Classes:
1. **`.hero`** — Enhanced with gradient animation, parallax background, and particle overlay
2. **`.service-card`** — Updated to use `.tilt-card` and `.glass-card` classes with 3D hover
3. **`.stat-item`** — Updated to use `.counter` and `.animate-on-scroll` classes
4. **`.pricing-card`** — Enhanced with animated border and `.glass-card` effect
5. **`.testimonial-card`** — Updated with `.tilt-card` and staggered content animation
6. **`.btn`** — Enhanced with `.btn-ripple` effect and hover animations
7. **`.page-section`** — Updated to use `.animate-on-scroll` for scroll-triggered entrance

## Dependencies
No external JavaScript libraries or frameworks are added. The redesign uses:
- **Font Awesome 6.4.0** (already included via CDN) — for icons
- **Google Fonts** (already included via CDN) — Inter and Poppins fonts
- All animations are implemented with vanilla CSS and JavaScript (no GSAP, AOS, or other animation libraries)
- This keeps the site lightweight, dependency-free, and compatible with the existing Netlify hosting setup

## Testing
1. **Visual verification** — Open `index.html` in a browser and verify all sections render correctly with modern styling
2. **Animation testing** — Scroll through all sections to verify scroll-triggered animations fire correctly with proper timing and stagger
3. **Responsive testing** — Test on mobile, tablet, and desktop breakpoints to ensure animations work and layout is correct
4. **Functionality testing** — Verify all interactive features work: mobile menu toggle, smooth scrolling, popup modal, chatbot, contact form, WhatsApp button, logo loading
5. **Performance testing** — Verify animations are smooth (60fps) and don't cause layout thrashing
6. **Cross-browser testing** — Test on Chrome, Firefox, Safari, and Edge

## Implementation Order
1. Create `css/animate.css` with all custom animation keyframes and utility classes
2. Create `css/style.css` with all styles (extracted, enhanced, and modernized from inline CSS)
3. Create `js/main.js` with all JavaScript (extracted, enhanced, and modernized from inline JS)
4. Refactor `index.html` to use external CSS/JS files, add animation trigger classes, and restructure markup
5. Test the website by opening `index.html` in a browser
6. Verify all animations and interactive features work correctly
7. Test responsive design on different screen sizes