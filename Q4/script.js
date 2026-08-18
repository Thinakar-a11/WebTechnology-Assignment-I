/* ==========================================================================
   ASSIGNMENT: WEB TECHNOLOGY - QUESTION 4
   SCENARIO: SCHOOL STUDENT GRADE AUTOMATION SYSTEM
   AUTHOR: INDIVIDUAL COLLEGE SUBMISSION
   FILE: script.js
   DESCRIPTION: JavaScript program to process five subject marks and display
                Total, Average, Grade, and Pass/Fail status demonstrating:
                1. Variables and Data Types
                2. Literals
                3. Operators
                4. Statements (Selection & Iteration)
                5. User-Defined Functions
   ========================================================================== */

// =============================================================================
// DEMONSTRATION OF REQUIREMENT 1: VARIABLES AND DATA TYPES
// Demonstrated Types: Number, String, Boolean, Array
// =============================================================================

/**
 * REQUIREMENT 5: User-Defined Function 1
 * Validates array of marks to ensure all 5 fields contain numeric values between 0 and 100.
 * @param {Array<number>} marksArray - Array of subject marks (Array Data Type)
 * @returns {boolean} - Boolean literal true if valid, false if invalid
 */
function validateMarks(marksArray) {
    // REQUIREMENT 4: Iteration Statement (for...of loop)
    for (const mark of marksArray) {
        // REQUIREMENT 3: Comparison and Logical Operators (isNaN, <, >)
        // REQUIREMENT 4: Selection Statement (if)
        if (isNaN(mark) || mark < 0 || mark > 100) {
            return false; // REQUIREMENT 2: Boolean Literal
        }
    }
    return true; // REQUIREMENT 2: Boolean Literal
}

/**
 * REQUIREMENT 5: User-Defined Function 2
 * Calculates total marks by iterating over the array of five subject marks.
 * @param {Array<number>} marksArray - Array containing 5 numeric subject marks
 * @returns {number} - Total accumulated score (Number Data Type)
 */
function calculateTotal(marksArray) {
    // REQUIREMENT 1: Variable Declaration (Number Data Type)
    // REQUIREMENT 2: Number Literal (0)
    let total = 0;

    // REQUIREMENT 4: Iteration Statement (for...of loop over array)
    for (const mark of marksArray) {
        // REQUIREMENT 3: Assignment & Arithmetic Addition Operator (+=)
        total += mark;
    }

    return total; // Return Number Data Type
}

/**
 * REQUIREMENT 5: User-Defined Function 3
 * Calculates average percentage from total marks and subject count.
 * @param {number} totalMarks - Accumulated total marks
 * @param {number} subjectCount - Total number of subjects (5)
 * @returns {number} - Average percentage value
 */
function calculateAverage(totalMarks, subjectCount) {
    // REQUIREMENT 3: Arithmetic Division Operator (/)
    const average = totalMarks / subjectCount; // REQUIREMENT 1: const Variable
    return average;
}

/**
 * REQUIREMENT 5: User-Defined Function 4
 * Determines letter grade based on overall average score.
 * Grading Criteria:
 *   Average >= 90 -> A+
 *   Average >= 80 -> A
 *   Average >= 70 -> B
 *   Average >= 60 -> C
 *   Average >= 50 -> D
 *   Average <  50 -> F
 * @param {number} averageScore - Student's average percentage
 * @returns {string} - Grade String Literal ("A+", "A", "B", "C", "D", "F")
 */
function calculateGrade(averageScore) {
    // REQUIREMENT 4: Selection Statements (if / else if / else)
    // REQUIREMENT 3: Comparison Operator (>=)
    // REQUIREMENT 2: String Literals ("A+", "A", "B", "C", "D", "F")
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
}

/**
 * REQUIREMENT 5: User-Defined Function 5
 * Determines Pass/Fail status according to academic rules:
 * Rule 1: Every individual subject mark must be >= 40.
 * Rule 2: Overall average percentage must be >= 50.
 * @param {Array<number>} marksArray - Subject marks array
 * @param {number} averageScore - Overall average percentage
 * @returns {boolean} - Boolean true for PASS, false for FAIL
 */
function checkPassFail(marksArray, averageScore) {
    // REQUIREMENT 4: Iteration Statement (Checking individual subject threshold)
    for (const mark of marksArray) {
        // REQUIREMENT 3: Comparison Operator (<) & Number Literal (40)
        // REQUIREMENT 4: Selection Statement (if)
        if (mark < 40) {
            return false; // Failed due to subject score below 40
        }
    }

    // REQUIREMENT 3: Comparison Operator (>=) & Logical Operator
    // Both conditions satisfied: each mark >= 40 AND average >= 50
    return averageScore >= 50;
}

/**
 * REQUIREMENT 5: User-Defined Function 6
 * Renders calculated total, average, grade, pass/fail status, and breakdown table on the webpage.
 */
function displayResults(total, average, grade, isPass, marksArray) {
    const resultsPlaceholder = document.getElementById('results-placeholder');
    const resultsDisplay = document.getElementById('results-display');
    const resTotal = document.getElementById('res-total');
    const resAverage = document.getElementById('res-average');
    const resGrade = document.getElementById('res-grade');
    const resStatus = document.getElementById('res-status');
    const resExplanation = document.getElementById('res-explanation');
    const explanationBox = document.getElementById('status-explanation-box');
    const explanationIcon = document.getElementById('explanation-icon');
    const breakdownTbody = document.getElementById('breakdown-tbody');

    // Format Total and Average strings
    // REQUIREMENT 1: String Formatting
    resTotal.textContent = `${total} / 500`;
    resAverage.textContent = average.toFixed(2);
    resGrade.textContent = grade;

    // Set Status Badge & Explanation Text
    // REQUIREMENT 4: Selection Statement (if / else)
    if (isPass) {
        // REQUIREMENT 2: String Literal ("PASS")
        resStatus.textContent = "PASS";
        resStatus.className = "badge-status status-pass";
        explanationBox.className = "explanation-box status-pass-bg";
        explanationIcon.textContent = "✅";
        resExplanation.textContent = "Congratulations! The student satisfied all passing criteria (Every subject mark ≥ 40 and Average ≥ 50%).";
    } else {
        // REQUIREMENT 2: String Literal ("FAIL")
        resStatus.textContent = "FAIL";
        resStatus.className = "badge-status status-fail";
        explanationBox.className = "explanation-box status-fail-bg";
        explanationIcon.textContent = "❌";

        // Identify specific failure reason
        let lowMarkCount = 0;
        for (const mark of marksArray) {
            if (mark < 40) lowMarkCount++;
        }

        if (lowMarkCount > 0 && average < 50) {
            resExplanation.textContent = `Result: FAIL. ${lowMarkCount} subject(s) scored below 40 marks and overall average is below 50%.`;
        } else if (lowMarkCount > 0) {
            resExplanation.textContent = `Result: FAIL. ${lowMarkCount} subject(s) scored below minimum required threshold of 40 marks.`;
        } else {
            resExplanation.textContent = `Result: FAIL. Overall average percentage (${average.toFixed(2)}%) is below required minimum threshold of 50%.`;
        }
    }

    // Populate Subject Breakdown Table
    const subjectNames = ["Subject 1 (Maths)", "Subject 2 (Physics)", "Subject 3 (Chemistry)", "Subject 4 (Comp Sci)", "Subject 5 (English)"];
    breakdownTbody.innerHTML = '';

    // REQUIREMENT 4: Iteration Statement (for loop with index)
    for (let i = 0; i < marksArray.length; i++) {
        const tr = document.createElement('tr');
        const markVal = marksArray[i];
        const subjectPassed = markVal >= 40;

        tr.innerHTML = `
            <td><strong>${subjectNames[i]}</strong></td>
            <td>${markVal} / 100</td>
            <td>40</td>
            <td><span class="${subjectPassed ? 'text-success' : 'text-danger'}">${subjectPassed ? '✔ Pass' : '✖ Fail (<40)'}</span></td>
        `;
        breakdownTbody.appendChild(tr);
    }

    // Toggle UI Visibility
    if (resultsPlaceholder) resultsPlaceholder.style.display = 'none';
    if (resultsDisplay) resultsDisplay.style.display = 'block';
}

/**
 * REQUIREMENT 5: User-Defined Function 7 (Main Event Handler)
 * Reads input values from form, validates data, calls calculation functions, and displays results.
 */
function calculateResult(event) {
    if (event) event.preventDefault(); // Prevent page reload

    const errorAlert = document.getElementById('error-alert');
    const errorMessage = document.getElementById('error-message');

    // Hide error banner initially
    errorAlert.style.display = 'none';

    // REQUIREMENT 1: Array Data Type containing 5 input values parsed as Numbers
    const inputIds = ['sub1', 'sub2', 'sub3', 'sub4', 'sub5'];
    const marks = []; // REQUIREMENT 2: Array Literal

    // REQUIREMENT 4: Iteration Statement (for loop to harvest input values)
    for (let i = 0; i < inputIds.length; i++) {
        const inputElem = document.getElementById(inputIds[i]);
        const valStr = inputElem ? inputElem.value.trim() : '';

        // REQUIREMENT 4: Selection Statement (Check empty input)
        if (valStr === '') {
            errorMessage.textContent = `Subject ${i + 1} mark is required. Please fill in all five subject fields.`;
            errorAlert.style.display = 'flex';
            return;
        }

        const markNum = parseFloat(valStr); // REQUIREMENT 1: Number Conversion
        marks.push(markNum);
    }

    // REQUIREMENT 5: Call User-Defined Function (validateMarks)
    if (!validateMarks(marks)) {
        errorMessage.textContent = 'Invalid mark entered! All marks must be numbers between 0 and 100.';
        errorAlert.style.display = 'flex';
        return;
    }

    // REQUIREMENT 1: Variables for Calculation Results
    // REQUIREMENT 5: Call User-Defined Functions
    const totalMarks = calculateTotal(marks); // Function call 1
    const subjectCount = marks.length; // REQUIREMENT 2: Number 5
    const averageScore = calculateAverage(totalMarks, subjectCount); // Function call 2
    const letterGrade = calculateGrade(averageScore); // Function call 3
    const isPass = checkPassFail(marks, averageScore); // Function call 4

    // REQUIREMENT 5: Call User-Defined Function to Display Results
    displayResults(totalMarks, averageScore, letterGrade, isPass, marks);
}

/**
 * REQUIREMENT 5: User-Defined Function 8
 * Pre-fills form with sample test cases specified in assignment requirements.
 * @param {number} testCaseId - Test case identifier (1, 2, or 3)
 */
function loadSampleTestCase(testCaseId) {
    let sampleMarks = [];

    // REQUIREMENT 4: Selection Statements (switch/if)
    if (testCaseId === 1) {
        // TEST CASE 1 (PASS): 85, 92, 78, 88, 95 -> Expected: Total 438, Avg 87.60%, Grade A, PASS
        sampleMarks = [85, 92, 78, 88, 95];
    } else if (testCaseId === 2) {
        // TEST CASE 2 (LOW MARK FAIL): 90, 85, 35, 80, 90 -> Expected: Total 380, Avg 76.00%, Grade B, FAIL
        sampleMarks = [90, 85, 35, 80, 90];
    } else if (testCaseId === 3) {
        // TEST CASE 3 (LOW AVG FAIL): 42, 45, 41, 44, 43 -> Expected: Total 215, Avg 43.00%, Grade F, FAIL
        sampleMarks = [42, 45, 41, 44, 43];
    }

    // Populate inputs
    const inputIds = ['sub1', 'sub2', 'sub3', 'sub4', 'sub5'];
    for (let i = 0; i < inputIds.length; i++) {
        const inputElem = document.getElementById(inputIds[i]);
        if (inputElem) inputElem.value = sampleMarks[i];
    }

    // Trigger calculation automatically
    calculateResult(null);
}

// Attach Event Listeners on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    const gradeForm = document.getElementById('grade-form');
    const resetBtn = document.getElementById('reset-btn');

    if (gradeForm) {
        gradeForm.addEventListener('submit', calculateResult);
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            const errorAlert = document.getElementById('error-alert');
            const resultsPlaceholder = document.getElementById('results-placeholder');
            const resultsDisplay = document.getElementById('results-display');

            if (errorAlert) errorAlert.style.display = 'none';
            if (resultsPlaceholder) resultsPlaceholder.style.display = 'block';
            if (resultsDisplay) resultsDisplay.style.display = 'none';
        });
    }
});
