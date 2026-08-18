/* ==========================================================================
   ASSIGNMENT: WEB TECHNOLOGY - QUESTION 3
   SCENARIO: ONLINE FASHION STORE HOMEPAGE
   BRAND: LUXE VOGUE — HAUTE COUTURE & MODERN STREETWEAR
   FILE: script.js
   DESCRIPTION: Vanilla JavaScript for shopping bag count, product filter tabs,
                toast notification, newsletter feedback, and mobile nav toggle.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    let cartCount = 0;
    const cartCountElement = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    const toastNotification = document.getElementById('toast-notification');
    const toastMessage = document.getElementById('toast-message');
    const filterTabs = document.querySelectorAll('.tab-btn');
    const productCards = document.querySelectorAll('.product-card');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const newsletterForm = document.getElementById('newsletter-form');

    // =========================================================================
    // FEATURE 1: Interactive Shopping Bag Counter & Toast Notification
    // =========================================================================
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productName = e.target.getAttribute('data-name') || 'Fashion Item';
            cartCount++;

            if (cartCountElement) {
                cartCountElement.textContent = cartCount;
            }

            // Display Toast Notification
            if (toastNotification && toastMessage) {
                toastMessage.textContent = `"${productName}" added to your bag!`;
                toastNotification.style.display = 'flex';

                setTimeout(() => {
                    toastNotification.style.display = 'none';
                }, 3000);
            }
        });
    });

    // =========================================================================
    // FEATURE 2: Product Category Filter Tabs
    // =========================================================================
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // =========================================================================
    // FEATURE 3: Mobile Hamburger Navigation Toggle
    // =========================================================================
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-open');
        });
    }

    // =========================================================================
    // FEATURE 4: Newsletter Form Interactive Feedback
    // =========================================================================
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            if (emailInput && emailInput.value) {
                alert(`Thank you for subscribing to LUXE VOGUE Club! VIP updates will be sent to ${emailInput.value}.`);
                emailInput.value = '';
            }
        });
    }
});
