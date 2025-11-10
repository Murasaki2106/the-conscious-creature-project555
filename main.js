// --- main.js ---
// This file handles client-side form submission simulation and feedback across all pages.

document.addEventListener('DOMContentLoaded', () => {
    
    // Find all forms that need submission handling (Report, Donate, Volunteer)
    const forms = document.querySelectorAll('#report-form, #donation-form, #volunteer-form');

    forms.forEach(form => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            
            const feedbackElement = document.getElementById(form.id + '-feedback');
            const submitButton = form.querySelector('button[type="submit"]');

            if (!form.checkValidity()) {
                feedbackElement.textContent = "Please fill out all required fields.";
                feedbackElement.classList.remove('hidden', 'text-accent');
                feedbackElement.classList.add('text-danger');
                return;
            }

            // --- Simulation of Submission ---
            submitButton.disabled = true;
            submitButton.innerHTML = '<svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Submitting...';

            setTimeout(() => {
                form.reset();
                submitButton.disabled = false;
                
                // Set success message based on form
                let successMessage;
                if (form.id === 'report-form') {
                    successMessage = "Thank you. Your confidential report has been submitted.";
                    submitButton.innerHTML = 'Submit Emergency Report';
                } else if (form.id === 'donation-form') {
                    successMessage = "Your generous donation has been processed! Thank you for your support.";
                    submitButton.innerHTML = 'Donate Now';
                } else if (form.id === 'volunteer-form') {
                    successMessage = "Welcome aboard! We've received your application and will be in touch soon.";
                    submitButton.innerHTML = 'Sign Me Up to Volunteer';
                }
                
                feedbackElement.textContent = successMessage;
                feedbackElement.classList.remove('hidden', 'text-danger');
                feedbackElement.classList.add('text-accent');
            }, 1500);
        });
    });
});