# Web Technology Assignment — Question 4
## Automated Student Grade Calculator System

---

### 1. Question Title
**Question 4: Automated Student Grade Calculator (JavaScript Control Structures & Functions)**

---

### 2. Original Scenario
*Scenario:* A school wants to automate the student grade calculation process.

---

### 3. Original Task
*Task:* Develop a JavaScript program that accepts marks of five subjects and displays the Total, Average, Grade, and Pass/Fail status. The solution should demonstrate:
- Variables and Data Types
- Literals
- Operators
- Statements (Selection and Iteration)
- User-defined Functions

---

### 4. Objective
To design and implement an automated student grade processing system using HTML5, CSS3, and Vanilla JavaScript that accepts marks for five subjects (0–100) and displays the Total Marks, Average Percentage, Letter Grade, and Pass/Fail Status while demonstrating core JavaScript programming principles.

---

### 5. Technologies Used
- **HTML5**: Semantic elements (`<header>`, `<main>`, `<section>`, `<form>`, `<label>`, `<input type="number">`, `<button>`, `<table>`, `<footer>`).
- **CSS3**: Flexible cards, CSS Grid & Flexbox, badge indicators, grade color highlights, and responsive media queries.
- **Vanilla JavaScript (ES6)**: Functions, `for...of` loops, `if/else if/else` selection statements, arithmetic/logical operators, array parsing, and DOM manipulation.

---

### 6. File Structure
```
Q4/
├── index.html       # Primary HTML5 user interface with 5 subject input fields
├── style.css        # Academic CSS3 stylesheet with grade & status styling
├── script.js        # Core JavaScript program implementing all 5 requirement concepts
└── README.md        # Comprehensive academic project documentation & submission report
```

---

### 7. How to Run
1. Navigate to the `Q4` directory on your local machine:
   `/Users/thinakarv/Documents/Projects/assignment/Q4/`
2. Open `index.html` in any web browser (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge) by double-clicking the file or pasting the direct URI into the address bar:
   `file:///Users/thinakarv/Documents/Projects/assignment/Q4/index.html`
3. **No internet connection or server setup is required.** The application works 100% offline.

---

### 8. Variables and Data Types Implementation
`script.js` demonstrates JavaScript variables and data types across the calculation workflow:
- `let total = 0` — Declares a mutable `Number` data type.
- `const average = totalMarks / subjectCount` — Declares an immutable `Number` data type.
- `const inputIds = ['sub1', 'sub2', 'sub3', 'sub4', 'sub5']` — Declares an `Array` data type.
- `const marks = []` — Declares an `Array` data type holding 5 subject marks.
- `const isPass = checkPassFail(marks, averageScore)` — Stores a `Boolean` data type (`true` or `false`).
- `const letterGrade = "A+"` — Stores a `String` data type.

---

### 9. Literals Implementation
Annotated under Requirement 2 in `script.js`:
- **Number Literals**: `0`, `40`, `50`, `60`, `70`, `80`, `90`, `100`, `500`.
- **String Literals**: `"A+"`, `"A"`, `"B"`, `"C"`, `"D"`, `"F"`, `"PASS"`, `"FAIL"`.
- **Boolean Literals**: `true`, `false`.
- **Array Literals**: `[]`, `[85, 92, 78, 88, 95]`.

---

### 10. Operators Implementation
Annotated under Requirement 3 in `script.js`:
- **Arithmetic Operators**: `+` (addition in loop), `/` (division for average `total / count`).
- **Comparison Operators**: `>=` (grade threshold `average >= 90`), `<` (pass threshold `mark < 40`), `===` (equality check).
- **Logical Operators**: `&&` (logical AND in `isNaN(mark) || mark < 0 || mark > 100`), `||` (logical OR).
- **Assignment Operators**: `=` (initialization), `+=` (accumulation `total += mark`).

---

### 11. Selection Statements Implementation
Annotated under Requirement 4 in `script.js`:
- **Grade Classification (`calculateGrade`)**:
  ```javascript
  if (averageScore >= 90) {
      return "A+";
  } else if (averageScore >= 80) {
      return "A";
  } else if (averageScore >= 70) {
      return "B";
  } else if (averageScore >= 60) {
      return "C";
  } else if (averageScore >= 50) {
      return "D";
  } else {
      return "F";
  }
  ```
- **Validation & Pass/Fail Selection**: `if (mark < 40)` and `if (isPass) { ... } else { ... }`.

---

### 12. Iteration Statements Implementation
Annotated under Requirement 4 in `script.js`:
- **Total Calculation Loop (`calculateTotal`)**:
  ```javascript
  for (const mark of marksArray) {
      total += mark;
  }
  ```
- **Pass Threshold Check Loop (`checkPassFail`)**:
  ```javascript
  for (const mark of marksArray) {
      if (mark < 40) return false;
  }
  ```
- **Subject Input Harvesting Loop**: `for (let i = 0; i < inputIds.length; i++)`.

---

### 13. User-Defined Functions Implementation
Annotated under Requirement 5 in `script.js`:
1. `validateMarks(marksArray)` — Validates array of marks (0–100).
2. `calculateTotal(marksArray)` — Computes sum of subject marks using iteration.
3. `calculateAverage(totalMarks, subjectCount)` — Calculates average percentage.
4. `calculateGrade(averageScore)` — Classifies average score into letter grades.
5. `checkPassFail(marksArray, averageScore)` — Evaluates pass/fail rules.
6. `displayResults(...)` — Renders formatted output to the DOM.
7. `calculateResult(event)` — Main event listener handling inputs & execution.
8. `loadSampleTestCase(testCaseId)` — Prefills form with test benchmarks.

---

### 14. Grade Calculation Logic
- `Average >= 90%` → **A+**
- `Average >= 80%` → **A**
- `Average >= 70%` → **B**
- `Average >= 60%` → **C**
- `Average >= 50%` → **D**
- `Average < 50%` → **F**

---

### 15. Pass / Fail Logic
- **PASS Rule**: Every individual subject mark must be at least **40** AND overall average percentage must be at least **50%**.
- **FAIL Rule**: If any subject mark is below **40** OR overall average is below **50%**, status is **FAIL**.

---

### 16. Test Cases & Verification Results

| Test Case | Subject Marks | Expected Total | Expected Avg | Expected Grade | Expected Status | Result Verification |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Case 1 (PASS)** | `85, 92, 78, 88, 95` | `438 / 500` | `87.60%` | **A** | **PASS** | ✅ Verified Match |
| **Case 2 (Low Mark Fail)** | `90, 85, 35, 80, 90` | `380 / 500` | `76.00%` | **B** | **FAIL** (Sub 3 < 40) | ✅ Verified Match |
| **Case 3 (Low Avg Fail)** | `42, 45, 41, 44, 43` | `215 / 500` | `43.00%` | **F** | **FAIL** (Avg < 50%) | ✅ Verified Match |
| **Case 4 (Invalid Input)** | `-5` or `105` or empty | Blocked | Blocked | Blocked | Alert Displayed | ✅ Verified Match |

---

### 17. Academic Conclusion
The Automated Student Grade Calculator successfully automates the academic evaluation process by accepting five subject marks and computing total, average, letter grade, and pass/fail status. The JavaScript solution demonstrates clean control structures, iteration loops, selection branches, and modular user-defined functions with comprehensive inline commentary. The application operates 100% offline, making it an ideal individual college submission.
