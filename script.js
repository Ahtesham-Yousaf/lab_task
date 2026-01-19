// DOM Elements
const feedbackForm = document.getElementById('feedbackForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ratingSelect = document.getElementById('rating');
const messageTextarea = document.getElementById('message');
const charCount = document.getElementById('charCount');
const successMessage = document.getElementById('successMessage');
const successDetails = document.getElementById('successDetails');
const submittedData = document.getElementById('submittedData');
const newFeedbackBtn = document.getElementById('newFeedbackBtn');
const resetBtn = document.getElementById('resetBtn');

// Error elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const ratingError = document.getElementById('ratingError');
const messageError = document.getElementById('messageError');

// Validation state
let isFormValid = false;

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Initialize character count
messageTextarea.addEventListener('input', updateCharCount);
function updateCharCount() {
    const count = messageTextarea.value.length;
    charCount.textContent = count;
    
    // Color code based on length
    if (count < 10) {
        charCount.style.color = '#e74c3c';
    } else if (count <= 500) {
        charCount.style.color = '#2ecc71';
    } else {
        charCount.style.color = '#e74c3c';
    }
}

// Initialize with character count
updateCharCount();

// Field validation functions
function validateName() {
    const name = nameInput.value.trim();
    if (name === '') {
        showError(nameInput, nameError, 'Name is required');
        return false;
    } else if (name.length < 2) {
        showError(nameInput, nameError, 'Name must be at least 2 characters');
        return false;
    } else {
        showSuccess(nameInput, nameError);
        return true;
    }
}

function validateEmail() {
    const email = emailInput.value.trim();
    if (email === '') {
        showError(emailInput, emailError, 'Email is required');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(emailInput, emailError, 'Please enter a valid email address');
        return false;
    } else {
        showSuccess(emailInput, emailError);
        return true;
    }
}

function validateRating() {
    const rating = ratingSelect.value;
    if (rating === '') {
        showError(ratingSelect, ratingError, 'Please select a rating');
        return false;
    } else {
        showSuccess(ratingSelect, ratingError);
        return true;
    }
}

function validateMessage() {
    const message = messageTextarea.value.trim();
    if (message === '') {
        showError(messageTextarea, messageError, 'Feedback message is required');
        return false;
    } else if (message.length < 10) {
        showError(messageTextarea, messageError, 'Message must be at least 10 characters');
        return false;
    } else if (message.length > 500) {
        showError(messageTextarea, messageError, 'Message cannot exceed 500 characters');
        return false;
    } else {
        showSuccess(messageTextarea, messageError);
        return true;
    }
}

// Helper functions for validation UI
function showError(inputElement, errorElement, message) {
    inputElement.classList.remove('valid');
    inputElement.classList.add('invalid');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function showSuccess(inputElement, errorElement) {
    inputElement.classList.remove('invalid');
    inputElement.classList.add('valid');
    errorElement.textContent = '';
    errorElement.style.display = 'none';
}

// Blur event listeners for immediate validation
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
ratingSelect.addEventListener('blur', validateRating);
messageTextarea.addEventListener('blur', validateMessage);

// Focus event listeners to clear validation state temporarily
[nameInput, emailInput, ratingSelect, messageTextarea].forEach(element => {
    element.addEventListener('focus', function() {
        this.classList.remove('invalid', 'valid');
        const errorId = this.id + 'Error';
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
    });
});

// Form submission handler
feedbackForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isRatingValid = validateRating();
    const isMessageValid = validateMessage();
    
    isFormValid = isNameValid && isEmailValid && isRatingValid && isMessageValid;
    
    if (isFormValid) {
        // Display success message
        displaySuccessMessage();
        
        // Hide the form
        feedbackForm.classList.add('hidden');
        successMessage.classList.remove('hidden');
        successMessage.classList.add('visible');
        
        // Clear form (optional - we're hiding it anyway)
        // feedbackForm.reset();
        // updateCharCount();
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.invalid');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// Display success message with submitted data
function displaySuccessMessage() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const rating = ratingSelect.value;
    const message = messageTextarea.value.trim();
    
    // Create stars based on rating
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            stars += '<i class="fas fa-star stars"></i>';
        } else {
            stars += '<i class="far fa-star stars"></i>';
        }
    }
    
    // Update success details
    successDetails.textContent = `Thank you, ${name}! We appreciate your ${rating}-star feedback.`;
    
    // Display submitted data
    submittedData.innerHTML = `
        <div class="data-item">
            <div class="data-label">Name:</div>
            <div class="data-value">${name}</div>
        </div>
        <div class="data-item">
            <div class="data-label">Email:</div>
            <div class="data-value">${email}</div>
        </div>
        <div class="data-item">
            <div class="data-label">Rating:</div>
            <div class="data-value">${stars} (${rating}/5)</div>
        </div>
        <div class="data-item">
            <div class="data-label">Feedback:</div>
            <div class="data-value">"${message}"</div>
        </div>
    `;
}

// New feedback button
newFeedbackBtn.addEventListener('click', function() {
    // Show form, hide success message
    feedbackForm.classList.remove('hidden');
    successMessage.classList.add('hidden');
    
    // Reset form
    feedbackForm.reset();
    
    // Reset validation states
    [nameInput, emailInput, ratingSelect, messageTextarea].forEach(element => {
        element.classList.remove('invalid', 'valid');
    });
    
    // Clear error messages
    [nameError, emailError, ratingError, messageError].forEach(errorElement => {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    });
    
    // Reset character count
    updateCharCount();
    
    // Scroll to top of form
    feedbackForm.scrollIntoView({ behavior: 'smooth' });
    nameInput.focus();
});

// Reset button
resetBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to reset the form? All entered data will be lost.')) {
        feedbackForm.reset();
        
        // Reset validation states
        [nameInput, emailInput, ratingSelect, messageTextarea].forEach(element => {
            element.classList.remove('invalid', 'valid');
        });
        
        // Clear error messages
        [nameError, emailError, ratingError, messageError].forEach(errorElement => {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        });
        
        // Reset character count
        updateCharCount();
        
        // Focus on first field
        nameInput.focus();
    }
});

// Real-time validation for message length
messageTextarea.addEventListener('input', function() {
    const message = this.value.trim();
    if (message.length > 500) {
        showError(this, messageError, 'Message cannot exceed 500 characters');
    } else if (message.length >= 10 || message.length === 0) {
        messageError.textContent = '';
        messageError.style.display = 'none';
        this.classList.remove('invalid');
    }
});

// Initialize form on page load
document.addEventListener('DOMContentLoaded', function() {
    // Focus on first field
    nameInput.focus();
    
    // Check if there's any stored data (optional enhancement)
    const storedData = localStorage.getItem('lastFeedback');
    if (storedData) {
        console.log('Last feedback was saved at:', storedData);
    }
});

// Optional: Store submission timestamp (not required by PDF but nice to have)
function storeSubmissionTimestamp() {
    const now = new Date();
    localStorage.setItem('lastFeedback', now.toISOString());
}

// Modify form submission to store timestamp
const originalSubmitHandler = feedbackForm.onsubmit;
feedbackForm.onsubmit = function(event) {
    const result = originalSubmitHandler ? originalSubmitHandler.call(this, event) : true;
    if (result !== false && isFormValid) {
        storeSubmissionTimestamp();
    }
    return result;
};