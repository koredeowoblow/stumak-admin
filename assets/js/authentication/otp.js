document.addEventListener("DOMContentLoaded", function() {
    const verifyButton = document.querySelector("a.btn.btn-primary.w-100.py-8.mb-4");
    const resendLink = document.querySelector("a.text-primary.fw-medium.ms-2");
    const inputs = document.querySelectorAll("input[type='number']");
    const messageContainer = document.createElement("div");
    messageContainer.style.textAlign = 'center';
    messageContainer.style.marginTop = '10px';
    document.querySelector('form').appendChild(messageContainer);

    let correctOtp = '123456'; // The OTP for validation, in a real scenario it should come from your server
    let enteredOtp = '';

    // Function to show messages
    function showMessage(message, isError = false) {
        messageContainer.innerHTML = message;
        messageContainer.style.color = isError ? 'red' : 'green';
        messageContainer.style.fontWeight = 'bold';
        messageContainer.style.fontSize = '16px';
    }

    // Function to validate the OTP entered by the user
    function validateOtp() {
        enteredOtp = '';
        inputs.forEach(input => {
            enteredOtp += input.value.trim();
        });

        if (enteredOtp.length !== 6) {
            showMessage("Please enter all 6 digits.", true);
            return false;
        }

        if (enteredOtp !== correctOtp) {
            showMessage("Invalid verification code. Please try again.", true);
            return false;
        }

        return true;
    }

    // Event listener for the "Verify My Account" button
    verifyButton.addEventListener("click", function(event) {
        event.preventDefault();

        // Validate OTP
        if (validateOtp()) {
            showMessage("Verification successful! Your account is now verified.", false);
        }
        if(validateOtp()) {
            window.location.href='overview.html'
        }
    });

    // Event listener for the "Resend" link
    resendLink.addEventListener("click", function(event) {
        event.preventDefault();

        // Simulate a resend action
        showMessage("The verification code has been resent to your mobile.", false);

        // Reset the input fields for the user to re-enter the code
        inputs.forEach(input => input.value = '');
        inputs[0].focus(); // Focus on the first input
    });
});
