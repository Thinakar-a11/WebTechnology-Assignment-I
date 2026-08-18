# Web Technology Assignment — Question 5
## Supermarket Billing System

---

### 1. Question Title
**Question 5: Supermarket Billing System (JavaScript Control Structures & Functions)**

---

### 2. Original Scenario
*Scenario:* A supermarket wants to automate its billing process.

---

### 3. Original Task
*Task:* Develop a JavaScript program that accepts product details, calculates the total bill amount, applies discount and tax, and displays the final bill. The solution should demonstrate:
- Variables and Data Types
- Literals
- Operators
- Statements (Selection and Iteration)
- User-defined Functions

---

### 4. Objective
To design and build an automated Supermarket Billing System using HTML5, CSS3, and Vanilla JavaScript that accepts multiple product details (Name, Quantity, Unit Price), calculates product-wise amount, subtotal, discount, 5% GST tax, and final payable bill amount while demonstrating core JavaScript programming principles.

---

### 5. Technologies Used
- **HTML5**: Semantic layout (`<header>`, `<main>`, `<section>`, `<form>`, `<table>`, `<input>`, `<button>`, `<footer>`).
- **CSS3**: CSS Grid & Flexbox, cards, status badges, currency highlight containers, and responsive media queries.
- **Vanilla JavaScript (ES6)**: Modular functions, `for...of` iteration loops, `if/else if/else` selection statements, arithmetic/logical operators, array of objects management, and DOM manipulation.

---

### 6. File Structure
```
Q5/
├── index.html       # Primary HTML5 supermarket billing interface with product input form and table
├── style.css        # Supermarket CSS3 stylesheet with emerald green theme and financial cards
├── script.js        # Core JavaScript program implementing all 5 requirement concepts with annotations
└── README.md        # Comprehensive academic project documentation & submission report
```

---

### 7. How to Run
1. Navigate to the `Q5` directory on your local machine:
   `/Users/thinakarv/Documents/Projects/assignment/Q5/`
2. Open `index.html` in any web browser (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge) by double-clicking the file or pasting the direct URI into the address bar:
   `file:///Users/thinakarv/Documents/Projects/assignment/Q5/index.html`
3. **No internet connection or server setup is required.** The application operates 100% offline.

---

### 8. Variables and Data Types Implementation
`script.js` demonstrates JavaScript variables and data types across the billing workflow:
- `const products = []` — Declares an `Array` data type holding product `Object` items.
- `const newProduct = { name: "Rice", quantity: 2, price: 60 }` — Declares an `Object` data type storing key-value attributes.
- `let subtotal = 0` — Declares a mutable `Number` data type for subtotal calculation.
- `const nameStr = "Rice"` — Declares a `String` data type for product name.
- `const isValid = validateProductInput(...)` — Stores a `Boolean` data type (`true` or `false`).

---

### 9. Literals Implementation
Annotated under Requirement 2 in `script.js`:
- **Number Literals**: `0`, `5`, `10`, `100`, `3000`, `5000`.
- **String Literals**: `"Product"`, `"Subtotal"`, `"Discount"`, `"Tax"`, `"Final Amount"`.
- **Boolean Literals**: `true`, `false`.
- **Array Literals**: `[]`.
- **Object Literals**: `{ name: ..., quantity: ..., price: ... }`.

---

### 10. Operators Implementation
Annotated under Requirement 3 in `script.js`:
- **Arithmetic Operators**: `*` (quantity * price), `/` (discount rate / 100), `+` (subtotal + tax), `-` (subtotal - discount).
- **Comparison Operators**: `>=` (`subtotal >= 5000`), `<` (`quantity <= 0`), `===` (`name === ''`).
- **Logical Operators**: `&&` (logical AND), `||` (logical OR).
- **Assignment Operators**: `=` (assignment), `+=` (`subtotal += productAmount`).

---

### 11. Selection Statements Implementation
Annotated under Requirement 4 in `script.js`:
- **Discount Slab Calculation (`calculateDiscount`)**:
  ```javascript
  if (subtotalAmount >= 5000) {
      discountRate = 10;
  } else if (subtotalAmount >= 3000) {
      discountRate = 5;
  } else {
      discountRate = 0;
  }
  ```
- **Validation & Explanation Selection**: `if (!validateProductInput(...))` and `if (discountRate === 10) { ... }`.

---

### 12. Iteration Statements Implementation
Annotated under Requirement 4 in `script.js`:
- **Subtotal Calculation Loop (`calculateSubtotal`)**:
  ```javascript
  for (const item of productsList) {
      const productAmount = calculateProductAmount(item.quantity, item.price);
      subtotal += productAmount;
  }
  ```
- **Table Rendering Loop (`renderProductTable`)**: `for (let i = 0; i < products.length; i++)`.

---

### 13. User-Defined Functions Implementation
Annotated under Requirement 5 in `script.js`:
1. `calculateProductAmount(quantity, unitPrice)` — Computes Quantity × Unit Price.
2. `calculateSubtotal(productsList)` — Sums product amounts using iteration loop.
3. `calculateDiscount(subtotalAmount)` — Evaluates discount rate (0%, 5%, 10%) and amount.
4. `calculateTax(amountAfterDiscount)` — Computes 5% GST tax on discounted total.
5. `calculateFinalAmount(amountAfterDiscount, taxAmount)` — Computes Final Payable Bill.
6. `validateProductInput(name, quantity, price)` — Validates input values.
7. `renderProductTable()` — Renders product list in HTML table.
8. `addProduct()` — Handles adding product objects to bill.
9. `removeProduct(index)` — Deletes selected product item and recalculates bill.
10. `calculateBill()` — Main controller executing all calculation functions.
11. `resetBill()` — Resets product list and DOM display.
12. `loadSampleTestCase(caseId)` — Prefills form with test benchmark data.

---

### 14. Product Amount Calculation Logic
$$\text{Product Amount} = \text{Quantity} \times \text{Unit Price}$$

---

### 15. Subtotal Calculation Logic
$$\text{Subtotal} = \sum_{i=1}^{N} \text{Product Amount}_i$$

---

### 16. Discount Logic
- `Subtotal >= ₹5000` $\rightarrow$ **10% Discount**
- `Subtotal >= ₹3000` $\rightarrow$ **5% Discount**
- `Subtotal < ₹3000` $\rightarrow$ **0% Discount (No Discount)**

$$\text{Discount Amount} = \frac{\text{Subtotal} \times \text{Discount Rate}}{100}$$
$$\text{Amount After Discount} = \text{Subtotal} - \text{Discount Amount}$$

---

### 17. Tax Logic
Applied at **5% GST** on Amount After Discount:
$$\text{Tax Amount} = \frac{\text{Amount After Discount} \times 5}{100}$$

---

### 18. Final Bill Calculation
$$\text{Final Bill Amount} = \text{Amount After Discount} + \text{Tax Amount}$$

---

### 19. Input Validation Logic
- **Product Name**: Required, non-empty text string.
- **Quantity**: Required, integer > 0.
- **Unit Price**: Required, numeric $\ge 0$.
- Block addition and display alert banner if invalid.

---

### 20. Test Cases & Verification Results

| Test Case | Product Details | Subtotal (₹) | Discount Rate | Discount Amount (₹) | Amount After Discount (₹) | Tax (5%) (₹) | Final Bill Amount (₹) | Verification |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **TEST 1 (0% Disc)** | Rice (2 @ 100 = 200)<br>Milk (2 @ 50 = 100) | **₹300.00** | **0%** | **₹0.00** | **₹300.00** | **₹15.00** | **₹315.00** | ✅ Verified Match |
| **TEST 2 (5% Disc)** | Rice (10 @ 200 = 2000)<br>Grocery Pack (10 @ 100 = 1000) | **₹3000.00** | **5%** | **₹150.00** | **₹2850.00** | **₹142.50** | **₹2992.50** | ✅ Verified Match |
| **TEST 3 (10% Disc)** | Premium Pack (10 @ 500 = 5000)<br>Household Pack (2 @ 500 = 1000) | **₹6000.00** | **10%** | **₹600.00** | **₹5400.00** | **₹270.00** | **₹5670.00** | ✅ Verified Match |
| **TEST 4 (Invalid)** | Empty Name, Qty 0, Price < 0 | *Blocked* | *Blocked* | *Blocked* | *Blocked* | *Blocked* | *Validation Alert* | ✅ Verified Match |

---

### 21. Academic Conclusion
The Supermarket Billing System successfully automates the point-of-sale checkout process by accepting multiple product details and calculating product amounts, aggregate subtotal, slab-based discounts, 5% GST tax, and final payable bill amount. The Vanilla JavaScript implementation demonstrates clean data structures, array-of-objects management, selection statements, iteration loops, and modular user-defined functions with comprehensive inline commentary. Operating 100% offline, the project provides an ideal individual college submission.
