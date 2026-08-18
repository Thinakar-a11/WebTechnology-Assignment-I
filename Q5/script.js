/* ==========================================================================
   ASSIGNMENT: WEB TECHNOLOGY - QUESTION 5
   SCENARIO: AUTOMATED SUPERMARKET BILLING SYSTEM
   AUTHOR: INDIVIDUAL COLLEGE SUBMISSION
   FILE: script.js
   DESCRIPTION: JavaScript program to process supermarket product details,
                calculate product amounts, subtotal, discount, tax, and final bill.
                Demonstrates:
                1. Variables and Data Types (Number, String, Boolean, Array, Object)
                2. Literals (Number, String, Boolean, Array, Object)
                3. Operators (Arithmetic, Comparison, Logical, Assignment)
                4. Statements (Selection: if/else if/else & Iteration: for...of)
                5. User-Defined Functions
   ========================================================================== */

// =============================================================================
// REQUIREMENT 1 & 2: GLOBAL STATE DECLARATION (ARRAY OF PRODUCT OBJECTS)
// REQUIREMENT 1: Array Data Type & Object Data Type
// REQUIREMENT 2: Array Literal []
// =============================================================================

// Stores product item objects: { name: String, quantity: Number, price: Number }
// REQUIREMENT 1: const Keyword & Array Data Type
const products = []; // REQUIREMENT 2: Array Literal []

// =============================================================================
// REQUIREMENT 5: USER-DEFINED FUNCTIONS FOR BILLING CALCULATIONS
// =============================================================================

/**
 * REQUIREMENT 5: User-Defined Function 1
 * Calculates individual product total amount based on quantity and price per unit.
 * Formula: Product Amount = Quantity * Unit Price
 * @param {number} quantity - Product quantity (Number Data Type)
 * @param {number} unitPrice - Price per single unit (Number Data Type)
 * @returns {number} - Total amount for the product (Number Data Type)
 */
function calculateProductAmount(quantity, unitPrice) {
    // REQUIREMENT 3: Arithmetic Operator (*)
    // REQUIREMENT 1: Number Data Type Calculation
    const amount = quantity * unitPrice;
    return amount;
}

/**
 * REQUIREMENT 5: User-Defined Function 2
 * Calculates aggregate subtotal by iterating over all added products.
 * Uses a loop to sum up each product's calculated amount.
 * @param {Array<Object>} productsList - Array containing product objects
 * @returns {number} - Subtotal sum amount (Number Data Type)
 */
function calculateSubtotal(productsList) {
    // REQUIREMENT 1: Variable Declaration (Number Data Type)
    // REQUIREMENT 2: Number Literal (0)
    let subtotal = 0;

    // REQUIREMENT 4: Iteration Statement (for...of loop over products array)
    for (const item of productsList) {
        // REQUIREMENT 5: Call User-Defined Function (calculateProductAmount)
        const productAmount = calculateProductAmount(item.quantity, item.price);

        // REQUIREMENT 3: Assignment & Addition Operator (+=)
        subtotal += productAmount;
    }

    return subtotal;
}

/**
 * REQUIREMENT 5: User-Defined Function 3
 * Determines discount rate and discount amount based on subtotal thresholds:
 *   Subtotal >= ₹5000 -> 10% discount
 *   Subtotal >= ₹3000 -> 5% discount
 *   Subtotal <  ₹3000 -> 0% discount
 * @param {number} subtotalAmount - Calculated subtotal
 * @returns {Object} - Object Literal containing discountRate and discountAmount
 */
function calculateDiscount(subtotalAmount) {
    // REQUIREMENT 1: Variable Declaration (Number Data Type)
    // REQUIREMENT 2: Number Literal (0)
    let discountRate = 0;

    // REQUIREMENT 4: Selection Statements (if / else if / else)
    // REQUIREMENT 3: Comparison Operators (>=)
    // REQUIREMENT 2: Number Literals (5000, 3000, 10, 5, 0)
    if (subtotalAmount >= 5000) {
        discountRate = 10;
    } else if (subtotalAmount >= 3000) {
        discountRate = 5;
    } else {
        discountRate = 0;
    }

    // REQUIREMENT 3: Arithmetic Operators (*, /)
    // Formula: Discount Amount = Subtotal * Discount Rate / 100
    const discountAmount = (subtotalAmount * discountRate) / 100;

    // REQUIREMENT 2: Object Literal returning structured discount result
    return {
        rate: discountRate,       // Number Data Type
        amount: discountAmount   // Number Data Type
    };
}

/**
 * REQUIREMENT 5: User-Defined Function 4
 * Calculates 5% tax (GST) on the amount after discount.
 * Formula: Tax = Amount After Discount * 5 / 100
 * @param {number} amountAfterDiscount - Subtotal minus discount amount
 * @returns {number} - Tax amount (Number Data Type)
 */
function calculateTax(amountAfterDiscount) {
    // REQUIREMENT 3: Arithmetic Operators (*, /)
    // REQUIREMENT 2: Number Literals (5, 100)
    const taxRate = 5;
    const taxAmount = (amountAfterDiscount * taxRate) / 100;
    return taxAmount;
}

/**
 * REQUIREMENT 5: User-Defined Function 5
 * Calculates final payable bill amount.
 * Formula: Final Bill = Amount After Discount + Tax
 * @param {number} amountAfterDiscount - Base taxable amount
 * @param {number} taxAmount - Calculated 5% tax amount
 * @returns {number} - Final Bill Amount
 */
function calculateFinalAmount(amountAfterDiscount, taxAmount) {
    // REQUIREMENT 3: Arithmetic Addition Operator (+)
    const finalBill = amountAfterDiscount + taxAmount;
    return finalBill;
}

/**
 * REQUIREMENT 5: User-Defined Function 6
 * Validates product entry fields before adding to bill.
 * Checks: Product name is non-empty, quantity > 0, price >= 0.
 * @param {string} name - Product Name
 * @param {number} quantity - Quantity
 * @param {number} price - Unit Price
 * @returns {boolean} - Boolean literal true if valid, false if invalid
 */
function validateProductInput(name, quantity, price) {
    // REQUIREMENT 3: Comparison Operators (===, <=, <) & Logical Operators (||, isNaN)
    // REQUIREMENT 4: Selection Statement (if)
    if (!name || name.trim() === '' || isNaN(quantity) || quantity <= 0 || isNaN(price) || price < 0) {
        return false; // REQUIREMENT 2: Boolean Literal false
    }
    return true; // REQUIREMENT 2: Boolean Literal true
}

// =============================================================================
// DOM MANIPULATION AND EVENT HANDLING FUNCTIONS
// =============================================================================

/**
 * REQUIREMENT 5: User-Defined Function 7
 * Renders the products list in the HTML table.
 */
function renderProductTable() {
    const tbody = document.getElementById('product-tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    // REQUIREMENT 4: Selection Statement (Check empty product list)
    if (products.length === 0) {
        tbody.innerHTML = `
            <tr id="empty-row">
                <td colspan="6" class="text-center text-muted">No products added yet. Use the form above or click a test case button.</td>
            </tr>
        `;
        return;
    }

    // REQUIREMENT 4: Iteration Statement (for loop with index to render rows)
    for (let i = 0; i < products.length; i++) {
        const item = products[i]; // REQUIREMENT 1: Object Data Type item
        
        // REQUIREMENT 5: Call User-Defined Function
        const itemAmount = calculateProductAmount(item.quantity, item.price);

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${i + 1}</strong></td>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td><strong>₹${itemAmount.toFixed(2)}</strong></td>
            <td>
                <button type="button" class="btn-remove" onclick="removeProduct(${i})">✖ Remove</button>
            </td>
        `;
        tbody.appendChild(tr);
    }
}

/**
 * REQUIREMENT 5: User-Defined Function 8
 * Adds a new product from input fields into the products array.
 */
function addProduct() {
    const nameInput = document.getElementById('prod-name');
    const qtyInput = document.getElementById('prod-qty');
    const priceInput = document.getElementById('prod-price');
    const errorAlert = document.getElementById('error-alert');
    const errorMessage = document.getElementById('error-message');

    // Hide error banner initially
    if (errorAlert) errorAlert.style.display = 'none';

    // REQUIREMENT 1: Variable declarations & data type parsing
    const nameStr = nameInput ? nameInput.value.trim() : '';
    const qtyNum = qtyInput ? parseInt(qtyInput.value.trim(), 10) : 0;
    const priceNum = priceInput ? parseFloat(priceInput.value.trim()) : -1;

    // REQUIREMENT 5: Call User-Defined Function (validateProductInput)
    if (!validateProductInput(nameStr, qtyNum, priceNum)) {
        if (errorMessage) {
            errorMessage.textContent = 'Invalid Input! Product Name is required, Quantity must be > 0, and Unit Price must be ≥ 0.';
        }
        if (errorAlert) errorAlert.style.display = 'flex';
        return;
    }

    // REQUIREMENT 2: Object Literal creating product record
    // REQUIREMENT 1: Object Data Type
    const newProduct = {
        name: nameStr,       // String Data Type
        quantity: qtyNum,    // Number Data Type
        price: priceNum      // Number Data Type
    };

    // Add object to global array
    products.push(newProduct);

    // Clear input fields
    if (nameInput) nameInput.value = '';
    if (qtyInput) qtyInput.value = '';
    if (priceInput) priceInput.value = '';

    // Re-render table and update calculations automatically
    renderProductTable();
    calculateBill();
}

/**
 * REQUIREMENT 5: User-Defined Function 9
 * Removes a specific product by index and updates calculations.
 * @param {number} index - Index of product to remove
 */
function removeProduct(index) {
    // REQUIREMENT 4: Selection Statement
    if (index >= 0 && index < products.length) {
        // Remove 1 product at index
        products.splice(index, 1);
        renderProductTable();
        calculateBill();
    }
}

/**
 * REQUIREMENT 5: User-Defined Function 10 (Main Bill Calculation Controller)
 * Calculates Subtotal, Discount, Tax, and Final Bill Amount, and updates DOM.
 */
function calculateBill() {
    const errorAlert = document.getElementById('error-alert');
    const errorMessage = document.getElementById('error-message');
    const summaryPlaceholder = document.getElementById('summary-placeholder');
    const summaryDisplay = document.getElementById('summary-display');

    // Check if products array is empty
    if (products.length === 0) {
        if (summaryPlaceholder) summaryPlaceholder.style.display = 'block';
        if (summaryDisplay) summaryDisplay.style.display = 'none';
        return;
    }

    if (errorAlert) errorAlert.style.display = 'none';

    // REQUIREMENT 5: Call User-Defined Functions for Step-by-Step Calculations
    // Step 1: Calculate Subtotal
    const subtotal = calculateSubtotal(products); // REQUIREMENT 1: Number

    // Step 2: Calculate Discount
    const discountObj = calculateDiscount(subtotal); // REQUIREMENT 1: Object
    const discountRate = discountObj.rate;
    const discountAmount = discountObj.amount;

    // Step 3: Calculate Amount After Discount
    // REQUIREMENT 3: Arithmetic Subtraction Operator (-)
    const amountAfterDiscount = subtotal - discountAmount;

    // Step 4: Calculate 5% Tax
    const taxAmount = calculateTax(amountAfterDiscount); // REQUIREMENT 1: Number

    // Step 5: Calculate Final Bill Amount
    const finalBillAmount = calculateFinalAmount(amountAfterDiscount, taxAmount); // REQUIREMENT 1: Number

    // DOM Elements Updates
    const resFinalAmount = document.getElementById('res-final-amount');
    const resSubtotal = document.getElementById('res-subtotal');
    const resDiscountRate = document.getElementById('res-discount-rate');
    const resDiscountAmount = document.getElementById('res-discount-amount');
    const resAmountAfterDiscount = document.getElementById('res-amount-after-discount');
    const resTaxAmount = document.getElementById('res-tax-amount');
    const resDiscountExplanation = document.getElementById('res-discount-explanation');

    // Format & Display Values using Currency String Formatting
    if (resFinalAmount) resFinalAmount.textContent = `₹${finalBillAmount.toFixed(2)}`;
    if (resSubtotal) resSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
    if (resDiscountRate) resDiscountRate.textContent = `${discountRate}%`;
    if (resDiscountAmount) resDiscountAmount.textContent = `- ₹${discountAmount.toFixed(2)}`;
    if (resAmountAfterDiscount) resAmountAfterDiscount.textContent = `₹${amountAfterDiscount.toFixed(2)}`;
    if (resTaxAmount) resTaxAmount.textContent = `+ ₹${taxAmount.toFixed(2)}`;

    // Set Explanation Message
    // REQUIREMENT 4: Selection Statement (if / else if / else)
    if (discountRate === 10) {
        if (resDiscountExplanation) resDiscountExplanation.textContent = `Subtotal is ₹${subtotal.toFixed(2)} (≥ ₹5,000). Applied 10% discount (Saved ₹${discountAmount.toFixed(2)}).`;
    } else if (discountRate === 5) {
        if (resDiscountExplanation) resDiscountExplanation.textContent = `Subtotal is ₹${subtotal.toFixed(2)} (≥ ₹3,000). Applied 5% discount (Saved ₹${discountAmount.toFixed(2)}).`;
    } else {
        if (resDiscountExplanation) resDiscountExplanation.textContent = `Subtotal is ₹${subtotal.toFixed(2)} (< ₹3,000). No discount applied (0%).`;
    }

    // Toggle Summary Panel Visibility
    if (summaryPlaceholder) summaryPlaceholder.style.display = 'none';
    if (summaryDisplay) summaryDisplay.style.display = 'block';
}

/**
 * REQUIREMENT 5: User-Defined Function 11
 * Clears all products and resets the billing interface.
 */
function resetBill() {
    // Empty products array (length = 0)
    products.length = 0;

    const nameInput = document.getElementById('prod-name');
    const qtyInput = document.getElementById('prod-qty');
    const priceInput = document.getElementById('prod-price');
    const errorAlert = document.getElementById('error-alert');
    const summaryPlaceholder = document.getElementById('summary-placeholder');
    const summaryDisplay = document.getElementById('summary-display');

    if (nameInput) nameInput.value = '';
    if (qtyInput) qtyInput.value = '';
    if (priceInput) priceInput.value = '';
    if (errorAlert) errorAlert.style.display = 'none';

    renderProductTable();

    if (summaryPlaceholder) summaryPlaceholder.style.display = 'block';
    if (summaryDisplay) summaryDisplay.style.display = 'none';
}

/**
 * REQUIREMENT 5: User-Defined Function 12
 * Pre-fills form with sample test cases specified in Q5 assignment requirements.
 * @param {number} caseId - Test Case ID (1, 2, or 3)
 */
function loadSampleTestCase(caseId) {
    resetBill(); // Clear existing products

    // REQUIREMENT 4: Selection Statement (if / else if)
    if (caseId === 1) {
        // TEST CASE 1 (0% DISCOUNT): Rice (2 @ 100) + Milk (2 @ 50) -> Subtotal 300, Disc 0, Tax 15, Final 315
        products.push({ name: "Rice", quantity: 2, price: 100 });
        products.push({ name: "Milk", quantity: 2, price: 50 });
    } else if (caseId === 2) {
        // TEST CASE 2 (5% DISCOUNT): Rice (10 @ 200) + Grocery Pack (10 @ 100) -> Subtotal 3000, Disc 150, Tax 142.50, Final 2992.50
        products.push({ name: "Rice", quantity: 10, price: 200 });
        products.push({ name: "Grocery Pack", quantity: 10, price: 100 });
    } else if (caseId === 3) {
        // TEST CASE 3 (10% DISCOUNT): Premium Grocery Pack (10 @ 500) + Household Pack (2 @ 500) -> Subtotal 6000, Disc 600, Tax 270, Final 5670
        products.push({ name: "Premium Grocery Pack", quantity: 10, price: 500 });
        products.push({ name: "Household Pack", quantity: 2, price: 500 });
    }

    renderProductTable();
    calculateBill();
}

// Attach Event Listeners on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('add-prod-btn');
    const calcBtn = document.getElementById('calc-bill-btn');
    const resetBtn = document.getElementById('reset-bill-btn');

    if (addBtn) addBtn.addEventListener('click', addProduct);
    if (calcBtn) calcBtn.addEventListener('click', calculateBill);
    if (resetBtn) resetBtn.addEventListener('click', resetBill);
});
