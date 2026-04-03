// ==================== UTILITY FUNCTIONS ====================

/**
 * Format card number with spaces
 */
function formatCardNumber(value) {
    return value
        .replace(/\s/g, '')
        .replace(/(\d{4})/g, '$1 ')
        .trim();
}

/**
 * Format expiry date as MM/YY
 */
function formatExpiryDate(value) {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
        return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
}

/**
 * Generate transaction ID
 */
function generateTransactionId() {
    return 'TXN-' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
}

/**
 * Check if on mobile device
 */
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// ==================== VALIDATION FUNCTIONS ====================

const validationRules = {
    'card-holder': {
        validate: (value) => value.trim().length >= 3,
        error: 'Cardholder name must be at least 3 characters'
    },
    'card-number': {
        validate: (value) => /^\d{16}$/.test(value.replace(/\s/g, '')),
        error: 'Card number must be 16 digits'
    },
    'expiry': {
        validate: (value) => {
            if (!/^\d{2}\/\d{2}$/.test(value)) return false;
            const [month, year] = value.split('/');
            const currentDate = new Date();
            const currentYear = currentDate.getFullYear() % 100;
            const currentMonth = currentDate.getMonth() + 1;
            const expMonth = parseInt(month, 10);
            const expYear = parseInt(year, 10);
            if (expMonth < 1 || expMonth > 12) return false;
            if (expYear < currentYear) return false;
            if (expYear === currentYear && expMonth < currentMonth) return false;
            return true;
        },
        error: 'Expiry date must be valid and in the future (MM/YY)'
    },
    'cvv': {
        validate: (value) => /^\d{3}$/.test(value),
        error: 'CVV must be 3 digits'
    },
    'mpesa-phone': {
        validate: (value) => {
            const cleaned = value.replace(/\D/g, '');
            return cleaned.length === 12 && cleaned.startsWith('254');
        },
        error: 'Enter a valid M-Pesa number (+254...)'
    },
    'ecocash-phone': {
        validate: (value) => {
            const cleaned = value.replace(/\D/g, '');
            return cleaned.length === 12 && cleaned.startsWith('263');
        },
        error: 'Enter a valid EcoCash number (+263...)'
    },
    'mpesa-amount': {
        validate: (value) => value && parseFloat(value) > 0,
        error: 'Enter a valid amount'
    },
    'ecocash-amount': {
        validate: (value) => value && parseFloat(value) > 0,
        error: 'Enter a valid amount'
    }
};

/**
 * Validate a single field
 */
function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const rule = validationRules[fieldId];
    if (!rule) return true;

    const isValid = rule.validate(field.value);
    const errorElement = document.getElementById(fieldId + '-error');

    if (!isValid) {
        field.classList.add('error');
        errorElement.textContent = rule.error;
        errorElement.classList.add('show');
    } else {
        field.classList.remove('error');
        errorElement.classList.remove('show');
    }
    return isValid;
}

/**
 * Validate entire form
 */
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!validateField(input.id)) {
            isValid = false;
        }
    });
    return isValid;
}

/**
 * Clear form validation
 */
function clearFormValidation(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.classList.remove('error');
        const errorElement = document.getElementById(input.id + '-error');
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    });
}

// ==================== MODAL FUNCTIONS ====================

/**
 * Open modal
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close modal
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

/**
 * Show success modal
 */
function showSuccessModal(title, message) {
    const titleEl = document.getElementById('success-title');
    const messageEl = document.getElementById('success-message');
    const txnIdEl = document.getElementById('txn-id');

    titleEl.textContent = title;
    messageEl.textContent = message;
    txnIdEl.textContent = generateTransactionId();

    openModal('success-modal');
}

// ==================== PAYMENT PROCESSING ====================

/**
 * Process card payment
 */
async function processCardPayment() {
    if (!validateForm('card-form')) {
        return;
    }

    // Check authentication
    if (!API_CLIENT.isAuthenticated()) {
        alert('Please sign in to continue with payment.');
        window.location.href = 'auth.html';
        return;
    }

    const cardHolder = document.getElementById('card-holder').value.trim();
    const cardNumber = document.getElementById('card-number').value;
    const expiry = document.getElementById('expiry').value;
    const cvv = document.getElementById('cvv').value;
    const amount = parseFloat(document.getElementById('card-amount').value);
    const payBtn = event.target;
    
    payBtn.disabled = true;
    payBtn.textContent = 'Processing...';

    try {
        // Call API to process card payment
        const result = await API_CLIENT.payments.processCard(
            window.currentBookingId || 'demo-booking',
            amount,
            {
                card_holder: cardHolder,
                card_number: cardNumber,
                expiry: expiry,
                cvv: cvv
            }
        );

        if (result.success) {
            showSuccessModal(
                'Card Payment Successful!',
                `Payment of ${amount.toLocaleString()} LSL from card ending in ${cardNumber.slice(-4)} has been processed successfully.`
            );
            closeModal('card-modal');
            document.getElementById('card-form').reset();
            clearFormValidation('card-form');
        } else {
            alert('Payment failed: ' + (result.message || 'Unknown error'));
        }
    } catch (error) {
        alert('Error processing payment: ' + error.message);
        console.error('Card payment error:', error);
    } finally {
        payBtn.disabled = false;
        payBtn.textContent = 'Pay Now';
    }
}

/**
 * Process M-Pesa payment
 */
async function processMpesaPayment() {
    if (!validateForm('mpesa-form')) {
        return;
    }

    // Check authentication
    if (!API_CLIENT.isAuthenticated()) {
        alert('Please sign in to continue with payment.');
        window.location.href = 'auth.html';
        return;
    }

    const phone = document.getElementById('mpesa-phone').value;
    const amount = document.getElementById('mpesa-amount').value;
    const payBtn = event.target;
    payBtn.disabled = true;
    payBtn.textContent = 'Processing...';

    try {
        // Call API to process M-Pesa payment
        const result = await API_CLIENT.payments.processMpesa(
            window.currentBookingId || 'demo-booking',
            phone,
            parseFloat(amount)
        );

        if (result.success) {
            showSuccessModal(
                'M-Pesa Request Sent!',
                `Payment request of KES ${amount} sent to ${phone}. Complete the payment on your phone.`
            );
            closeModal('mpesa-modal');
            document.getElementById('mpesa-form').reset();
            clearFormValidation('mpesa-form');
        } else {
            alert('M-Pesa error: ' + (result.message || 'Unknown error'));
        }
    } catch (error) {
        alert('Error: ' + error.message);
        console.error('M-Pesa error:', error);
    } finally {
        payBtn.disabled = false;
        payBtn.textContent = 'Send Request';
    }
}

/**
 * Process EcoCash payment
 */
async function processEcocashPayment() {
    if (!validateForm('ecocash-form')) {
        return;
    }

    // Check authentication
    if (!API_CLIENT.isAuthenticated()) {
        alert('Please sign in to continue with payment.');
        window.location.href = 'auth.html';
        return;
    }

    const phone = document.getElementById('ecocash-phone').value;
    const amount = document.getElementById('ecocash-amount').value;
    const payBtn = event.target;
    payBtn.disabled = true;
    payBtn.textContent = 'Processing...';

    try {
        // Call API to process EcoCash payment
        const result = await API_CLIENT.payments.processEcocash(
            window.currentBookingId || 'demo-booking',
            phone,
            parseFloat(amount)
        );

        if (result.success) {
            showSuccessModal(
                'EcoCash Request Sent!',
                `Payment request of ZWL ${amount} sent to ${phone}. Complete the payment on your phone.`
            );
            closeModal('ecocash-modal');
            document.getElementById('ecocash-form').reset();
            clearFormValidation('ecocash-form');
        } else {
            alert('EcoCash error: ' + (result.message || 'Unknown error'));
        }
    } catch (error) {
        alert('Error: ' + error.message);
        console.error('EcoCash error:', error);
    } finally {
        payBtn.disabled = false;
        payBtn.textContent = 'Send Request';
    }
}

// ==================== EVENT LISTENERS ====================

document.addEventListener('DOMContentLoaded', () => {
    // Card number formatting
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', (e) => {
            e.target.value = formatCardNumber(e.target.value);
        });
    }

    // Expiry date formatting
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', (e) => {
            e.target.value = formatExpiryDate(e.target.value);
        });
    }

    // CVV input (numbers only)
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }

    // M-Pesa phone input
    const mpesaPhoneInput = document.getElementById('mpesa-phone');
    if (mpesaPhoneInput) {
        mpesaPhoneInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 12);
        });
    }

    // EcoCash phone input
    const ecocashPhoneInput = document.getElementById('ecocash-phone');
    if (ecocashPhoneInput) {
        ecocashPhoneInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 12);
        });
    }

    // Modal close on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                closeModal(modal.id);
            });
        }
    });

    // Prevent form submission
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
        });
    });
});