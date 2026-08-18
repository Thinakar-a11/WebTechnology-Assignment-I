/* ==========================================================================
   ASSIGNMENT: WEB TECHNOLOGY - QUESTION 2
   INSTITUTION: KPR INSTITUTE OF ENGINEERING AND TECHNOLOGY (KPRIET)
   PROJECT: KPRIET STUDENT ADMISSION PORTAL 2026
   FILE: script.js
   DESCRIPTION: Vanilla JavaScript for form interaction, live validation,
                photo upload preview, reset confirmation, and receipt modal.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const admissionForm = document.getElementById('admission-form');
    const photoInput = document.getElementById('passport-photo');
    const photoPreviewContainer = document.getElementById('photo-preview-container');
    const resetBtn = document.getElementById('reset-btn');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');

    // =========================================================================
    // FEATURE 1: Passport Photo File Upload Preview
    // =========================================================================
    if (photoInput && photoPreviewContainer) {
        photoInput.addEventListener('change', function (e) {
            const file = e.target.files[0];
            photoPreviewContainer.innerHTML = ''; // Clear previous preview

            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function (event) {
                    const img = document.createElement('img');
                    img.src = event.target.result;
                    img.alt = 'Uploaded Passport Photo Preview';
                    img.title = file.name;
                    photoPreviewContainer.appendChild(img);
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // =========================================================================
    // FEATURE 2: Reset Form Confirmation
    // =========================================================================
    if (resetBtn && admissionForm) {
        resetBtn.addEventListener('click', function (e) {
            const confirmReset = confirm('Are you sure you want to reset all fields in the admission form?');
            if (!confirmReset) {
                e.preventDefault(); // Cancel form reset
            } else {
                if (photoPreviewContainer) photoPreviewContainer.innerHTML = '';
            }
        });
    }

    // =========================================================================
    // FEATURE 3: Interactive Form Submission & Modal Receipt Display
    // =========================================================================
    if (admissionForm) {
        admissionForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Prevent full page reload

            // HTML5 Form Validation check
            if (!admissionForm.checkValidity()) {
                admissionForm.reportValidity();
                return;
            }

            // Extract values for summary modal
            const fullName = document.getElementById('full-name')?.value || 'Student Applicant';
            const departmentSelect = document.getElementById('department-select');
            const departmentName = departmentSelect ? departmentSelect.options[departmentSelect.selectedIndex].text : 'B.E. Engineering';

            // Populate receipt modal fields
            const receiptName = document.getElementById('receipt-name');
            const receiptDept = document.getElementById('receipt-dept');
            const receiptAppNo = document.getElementById('receipt-app-no');

            if (receiptName) receiptName.textContent = fullName;
            if (receiptDept) receiptDept.textContent = departmentName;
            if (receiptAppNo) {
                const randomId = Math.floor(1000 + Math.random() * 9000);
                receiptAppNo.textContent = `KPRIET-2026-${randomId}`;
            }

            // Show success modal
            if (successModal) {
                successModal.style.display = 'flex';
            }
        });
    }

    // Close Modal Button Handler
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', function () {
            successModal.style.display = 'none';
        });

        // Close on clicking overlay outside card
        successModal.addEventListener('click', function (e) {
            if (e.target === successModal) {
                successModal.style.display = 'none';
            }
        });
    }

    // =========================================================================
    // FEATURE 4: Active Navigation Link Highlighting on Scroll
    // =========================================================================
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section[id], header[id]');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active-link');
            if (item.getAttribute('href') === `#${currentSection}`) {
                item.classList.add('active-link');
            }
        });
    });
});
