# Web Technology Assignment — Question 3
## LUXE VOGUE Online Fashion Store Homepage

---

### 1. Question Title
**Question 3: Online Fashion Store Homepage (HTML5, CSS3 & UI Design Principles)**

---

### 2. Original Scenario
*Scenario:* An online fashion store wants an attractive home page to improve customer engagement.

---

### 3. Original Task
*Task:* Design the homepage using HTML5 and CSS3 by incorporating:
- Backgrounds and Borders
- Text Effects
- CSS Animations
- Multiple Column Layout
- User Interface Design Principles

---

### 4. Objective
To design and develop a luxury online fashion store homepage for **LUXE VOGUE — Haute Couture & Modern Streetwear** that elevates brand identity and user engagement while demonstrating all five core web design requirements: Backgrounds and Borders, Text Effects, CSS Keyframe Animations, Multiple-Column Grid Layouts, and User Interface Design Principles.

---

### 5. Technologies Used
- **HTML5**: Semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<button>`).
- **CSS3**: Linear & radial gradients, glassmorphism (`backdrop-filter`), multi-style borders, border radii (`8px`, `16px`, `24px`, `50%`), gradient text clipping (`background-clip: text`), `@keyframes` animations, CSS Grid multi-column layouts, and responsive `@media` queries.
- **Vanilla JavaScript (ES6)**: Shopping bag live counter (+1 on add to bag), product category tab filtering, toast notifications, newsletter feedback, and mobile menu toggle.

---

### 6. File Structure
```
Q3/
├── index.html       # Primary HTML5 semantic homepage for LUXE VOGUE fashion store
├── style.css        # CSS3 stylesheet containing all requirement code annotations
├── script.js        # Vanilla JS for shopping bag count, product tabs & toast feedback
├── README.md        # Complete academic documentation & submission report
│
└── assets/
    ├── hero-banner.jpg     # High-resolution local fashion hero visual (JPEG format)
    ├── cat-women.jpg       # Local Women's Couture category image (JPEG format)
    ├── cat-men.jpg         # Local Men's Tailored category image (JPEG format)
    ├── cat-footwear.jpg    # Local Footwear category image (JPEG format)
    ├── cat-accessories.jpg # Local Accessories category image (JPEG format)
    ├── prod-1.jpg          # Product 1: Cashmere Trench Coat (JPEG format)
    ├── prod-2.jpg          # Product 2: Urban Leather Sneakers (JPEG format)
    ├── prod-3.jpg          # Product 3: Silk Velvet Evening Gown (JPEG format)
    ├── prod-4.jpg          # Product 4: Chronograph Gold Watch (JPEG format)
    ├── prod-5.jpg          # Product 5: Slim-Fit Italian Blazer (JPEG format)
    ├── prod-6.jpg          # Product 6: Designer Leather Tote (JPEG format)
    ├── prod-7.jpg          # Product 7: Oversized Cashmere Sweater (JPEG format)
    └── prod-8.jpg          # Product 8: Retro Acetate Sunglasses (JPEG format)
```

---

### 7. How to Run
1. Navigate to the `Q3` directory on your local machine:
   `/Users/thinakarv/Documents/Projects/assignment/Q3/`
2. Open `index.html` in any web browser (Google Chrome, Mozilla Firefox, Safari, Edge) by double-clicking the file or pasting the direct URI into the address bar:
   `file:///Users/thinakarv/Documents/Projects/assignment/Q3/index.html`
3. **No internet connection or server setup is required.** All visual fashion assets are stored locally inside `Q3/assets/`.

---

### 8. Backgrounds and Borders Implementation
The CSS stylesheet (`style.css`) contains code comments annotating Requirement 1:
- **Gradients**:
  - Linear Gold Gradient: `linear-gradient(135deg, #BF953F 0%, #FCF6BA 25%, #B38728 50%, #FBF5B7 75%, #AA771C 100%)`.
  - Dark Card Gradient: `linear-gradient(135deg, #181C26 0%, #0E1017 100%)`.
  - Radial Background Glow: `radial-gradient(circle, rgba(212, 175, 55, 0.12) 0%, rgba(10, 12, 16, 0) 70%)`.
- **Glassmorphism**: `backdrop-filter: blur(12px)` on header.
- **Borders & Radius**:
  - Card & Section Borders: `border: 1px solid rgba(255, 255, 255, 0.08)`.
  - Gold Accent Borders: `border: 2px solid var(--gold-primary)`.
  - Border Radii: Rounded pill buttons (`30px`), card corners (`16px`, `24px`), circular badge icons (`50%`).

---

### 9. Text Effects Implementation
Annotated under Requirement 2 in `style.css`:
- **Text Shadows**: `text-shadow: 0 4px 20px rgba(0, 0, 0, 0.6)` on hero headings.
- **Gradient Text Clipping**: `background: var(--gold-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent;`.
- **Typography Formatting**: `text-transform: uppercase`, `letter-spacing: 2px`, `font-weight: 800`.
- **Hover Text Effects**: Nav links and category CTAs transition to gold accent colors with `letter-spacing: 1px` tracking.

---

### 10. CSS Animations Implementation
Annotated under Requirement 3 in `style.css`:
- **Automatic Load Animation (`@keyframes heroEntrance`)**: Hero content smoothly fades in and elevates vertically on page load (`transform: translateY(30px) → translateY(0)`).
- **Floating Badge Animation (`@keyframes floatBadge`)**: Continuous floating motion applied to the Autumn Sale badge (`animation: floatBadge 4s ease-in-out infinite alternate`).
- **Interactive Hover Animations**: Product cards and category images elevate (`transform: translateY(-8px)`), zoom (`transform: scale(1.08)`), and glow on cursor hover.

---

### 11. Multiple Column Layout Implementation
Annotated under Requirement 4 in `style.css`:
- **CSS Grid**: Both the Category Section (`.categories-grid`) and Featured Products Section (`.products-grid`) use explicit CSS Grid declarations (`grid-template-columns: repeat(4, 1fr)`).
- **Responsive Media Queries**:
  - **Desktop (>1024px)**: 4 columns for Categories, Products, and Brand Values.
  - **Tablet (768px–1024px)**: Adaptive 2-column layout (`repeat(2, 1fr)`).
  - **Mobile (<600px)**: Single-column stacked layout (`1fr`).

---

### 12. User Interface Design Principles Implementation
Annotated under Requirement 5 in `style.css`:
- **Visual Hierarchy**: Clear typography scale from 3.2rem hero headings to 0.75rem category tags.
- **High Contrast**: Premium dark background (`#0A0C10`) paired with champagne gold (`#D4AF37`) and crisp white text.
- **Consistency & Alignment**: Harmonious 24px/32px spacing grid and aligned cards.
- **Clear Calls to Action (CTAs)**: Distinct "Explore Collection", "Shop New Arrivals", and "Add to Bag 🛍️" gold pill buttons.

---

### 13. Responsive Design
Verified across key viewports:
- **Desktop (1440px)**: Full multi-column grid, expanded header, floating fashion hero card.
- **Tablet (768px)**: Adaptive 2-column product & category grid, scaled typography.
- **Mobile (375px/414px)**: Collapsible hamburger menu, single-column stacked layout, full-width touch buttons, **zero horizontal scrolling**.

---

### 14. Testing Checklist Information
- [x] Direct browser launch via `file:///Users/thinakarv/Documents/Projects/assignment/Q3/index.html`.
- [x] All 13 local fashion JPEG image files in `Q3/assets/` load 100% offline.
- [x] `@keyframes heroEntrance` animation executes automatically when the page loads.
- [x] `@keyframes floatBadge` continuous floating animation works smoothly.
- [x] 4-column desktop layout collapses to 2 columns on tablet and 1 column on mobile.
- [x] Clicking "Add to Bag" increments the header bag counter (+1) and displays a toast notification.
- [x] Product filter tabs (All, Outerwear, Footwear, Accessories) filter items dynamically.
- [x] Zero JavaScript or HTML syntax errors (`node --check` and `python3 html.parser` passed).

---

### 15. Academic Conclusion
The LUXE VOGUE Online Fashion Store Homepage successfully satisfies all five original assignment requirements through modern HTML5 semantic markup, CSS3 styling, and vanilla JavaScript interactivity. By leveraging CSS Grid for multi-column layouts, CSS `@keyframes` for smooth animations, and luxury design principles for backgrounds, borders, and typography, the application delivers a real-world e-commerce experience. The complete project functions 100% offline without external dependencies, making it an ideal individual college submission.
