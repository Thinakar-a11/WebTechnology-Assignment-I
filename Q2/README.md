# Web Technology Assignment — Question 2
## KPRIET Student Admission Portal 2026

---

### 1. Question Title
**Question 2: Digitized Student Admission Form (HTML5, CSS3 & Responsive Design)**

---

### 2. Original Scenario
*Scenario:* A college wants to digitize its student admission process.

*Task:* Design a responsive Student Admission Form using HTML5 and CSS3. Your webpage should demonstrate:
- HTML Form Elements
- Different Input Types
- Media Elements (Image/Video/Audio)
- CSS3 Selectors
- Box Model
- Responsive User Interface

---

### 3. Objective
To create a fully functional, professional, responsive web application for **KPR Institute of Engineering and Technology (KPRIET)** that digitizes undergraduate student admissions while demonstrating mastery of core HTML5 semantic structuring, diverse input validation types, native offline media integration, comprehensive CSS3 selector patterns, the CSS Box Model abstraction, and mobile-first responsive layouts.

---

### 4. Technologies Used
- **HTML5**: Semantic elements (`<header>`, `<nav>`, `<section>`, `<article>`, `<fieldset>`, `<legend>`, `<form>`, `<label>`, `<input>`, `<select>`, `<textarea>`, `<video>`, `<audio>`, `<img>`, `<button>`).
- **CSS3**: Vanilla CSS layout engines (CSS Grid & Flexbox), CSS Box Model properties (`margin`, `padding`, `border`, `width`/`height`), CSS3 Selector patterns (Element, Class, ID, Attribute, Child/Descendant, Pseudo-classes, Pseudo-elements), and media queries (`@media screen`).
- **JavaScript (ES6)**: Vanilla JavaScript for file upload image preview, reset confirmation dialogs, form validation reporting, and interactive submission receipt modal window.
- **Branding**: Official KPR Institute of Engineering and Technology (KPRIET) brand identity (Navy Blue `#002B49`, Warm Gold `#D4AF37`).

---

### 5. File Structure
```
Q2/
│
├── index.html       # Primary semantic HTML5 webpage & admission portal
├── style.css        # CSS3 stylesheet with selector & Box Model commentary
├── script.js        # Vanilla JS for form validation, preview & modal receipt
├── README.md        # Complete academic documentation & submission report
│
└── assets/
    ├── kpriet-logo.png        # Official KPRIET institutional logo (PNG format)
    ├── college-banner.jpg     # Official KPRIET main campus building image (JPG format)
    ├── admission-welcome.mp4  # Local video orientation asset (H.264 MP4 format)
    └── admission-guidance.wav # Local spoken voice guidance asset (PCM WAV format)
```

---

### 6. How to Run
1. Navigate to the `Q2` directory on your local machine:
   `/Users/thinakarv/Documents/Projects/assignment/Q2/`
2. Open `index.html` in any modern web browser (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge) by double-clicking the file or pasting the direct URI into the address bar:
   `file:///Users/thinakarv/Documents/Projects/assignment/Q2/index.html`
3. **No internet connection or server setup is required.** The application works 100% offline using local media assets.

---

### 7. HTML Form Elements Demonstration
The admission form demonstrates semantic HTML5 form structuring across 9 organized fieldsets:
- `<form action="#" method="POST" id="admission-form" enctype="multipart/form-data">`
- `<fieldset>` and `<legend>` for logical grouping of related inputs.
- `<label for="...">` for accessibility and input binding.
- `<input>` for diverse data entry.
- `<select>` and `<option>` for department selection and board choices.
- `<textarea>` for street address and Statement of Purpose.
- `radio` buttons for gender and quota selection.
- `checkbox` options for co-curricular club interests and declaration agreement.
- `<button type="submit">` and `<button type="reset">` for form actions.

---

### 8. Different Input Types Demonstration
The project demonstrates 9 distinct HTML5 input types used naturally:
1. `type="text"` — Full Name, Roll Number, City, State, Pincode.
2. `type="email"` — Student Email Address with native regex validation.
3. `type="tel"` — Mobile Number with `pattern="[0-9]{10}"`.
4. `type="date"` — Date of Birth with `min="2000-01-01"` and `max="2010-12-31"`.
5. `type="number"` — HSC Aggregate Percentage with `min="35"`, `max="100"`, `step="0.01"`.
6. `type="password"` — Portal Password with `minlength="8"`.
7. `type="file"` — Passport Photograph (`accept="image/*"`) & Marksheet (`accept=".pdf,image/*"`).
8. `type="radio"` — Gender (`name="gender"`) & Admission Quota (`name="quota"`).
9. `type="checkbox"` — Co-curricular interests (`name="interests"`) & Final Declaration (`name="declaration_agree"`).

---

### 9. Media Elements Demonstration
All three HTML5 media elements are integrated with local offline files in `Q2/assets/`:
1. **Image (`<img>`)**:
   - `assets/kpriet-logo.png`: Official high-resolution KPRIET institutional logo in the header and media showcase.
   - `assets/college-banner.jpg`: Official KPRIET campus hero image with `alt` description and caption.
2. **Video (`<video>`)**:
   - `assets/admission-welcome.mp4`: Local H.264 MP4 video player equipped with `controls`, `poster`, and `width="100%"`.
3. **Audio (`<audio>`)**:
   - `assets/admission-guidance.wav`: Local PCM WAV voice guidance audio player with `controls` attribute.

---

### 10. CSS3 Selectors Demonstration
`style.css` contains clear commentary highlighting the following CSS3 selector types:
- **Element Selectors**: `header`, `nav`, `form`, `fieldset`, `legend`, `h1`, `h2`, `footer`.
- **Class Selectors**: `.form-control`, `.btn-primary`, `.media-card`, `.box-layer`, `.required-asterisk`.
- **ID Selectors**: `#admission-form`, `#hero-banner`, `#submit-btn`, `#main-logo`, `#header`.
- **Attribute Selectors**: `input[type="email"]`, `input[type="tel"]`, `input[required]`, `select[required]`.
- **Child / Descendant Selectors**: `.form-group > label`, `.radio-group label`, `.nav-links li a`.
- **Pseudo-Classes**: `:hover`, `:focus`, `:checked`, `:valid`, `:invalid`, `:not()`.
- **Pseudo-Elements**: `::placeholder`, `::before`, `::after`.

---

### 11. Box Model Demonstration
The CSS Box Model is implemented across every element of the application via `box-sizing: border-box`. In `style.css`, Box Model properties are systematically applied and documented for faculty evaluation:
- **Content**: Explicit `width` and `height` dimensions on form inputs, buttons, and card containers.
- **Padding**: Internal element clearance around form fields (`12px 16px`), fieldsets (`24px`), buttons (`14px 28px`), and cards.
- **Border**: Edge boundaries surrounding form fieldsets (`2px solid`), input focus states (`1px solid`), header (`4px solid gold`), and modal dialogs.
- **Margin**: External clearance between fieldsets, form groups, section cards (`36px auto`), and action buttons.

---

### 12. Responsive UI Demonstration
The layout responds dynamically across screen sizes without horizontal scrolling:
- **Desktop (> 1024px)**: Multi-column CSS Grid layout (2-column hero, 3-column media cards, 2 & 3 column form fieldsets).
- **Tablet (600px – 1024px)**: Adaptive 2-column grid layout, centered header, and collapsible navigation bar.
- **Mobile (< 600px)**: Single-column stacked layout, full-width touch-friendly buttons (`width: 100%`), scalable video/audio containers, and mobile-friendly form controls.

---

### 13. Testing Information
The project was tested locally and verified offline against the following checklist:
- [x] Direct file opening via `file:///Users/thinakarv/Documents/Projects/assignment/Q2/index.html`.
- [x] Official KPRIET PNG logo rendering crisp in header.
- [x] Official KPRIET campus JPG banner image loading properly.
- [x] Local MP4 video playing natively with video & audio tracks.
- [x] Local WAV audio playing spoken admissions guide smoothly.
- [x] HTML5 input validations enforcing email format, 10-digit phone numbers, and percentage range.
- [x] Photo upload preview rendering selected image thumbnail dynamically via JavaScript.
- [x] Reset button prompting user confirmation dialog before clearing input fields.
- [x] Submit button generating an interactive receipt preview modal with unique application number.
- [x] Layout responsive across Desktop, Tablet, and Mobile viewports with zero horizontal scrolling.

---

### 14. Academic Conclusion
The digitized KPRIET Student Admission Portal 2026 successfully demonstrates all core principles of modern web technology required by the assignment. By combining semantic HTML5 form controls and native media players with modular CSS3 styling and vanilla JavaScript interactivity, the solution delivers an intuitive user experience. The complete project operates offline without external network dependencies, making it an ideal individual college submission.
