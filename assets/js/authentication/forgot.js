document.addEventListener("DOMContentLoaded", function() {
    const emailInput = document.getElementById("exampleInputEmail1");
    const forgotPasswordButton = document.querySelector("a[href='javascript:void(0)']");
    const messageContainer = document.createElement("div");
    messageContainer.style.textAlign = 'center';
    messageContainer.style.marginTop = '10px';
    document.querySelector('form').appendChild(messageContainer);
    
    let otpSent = false;
    let correctOtp = '';

    // Show message function
    function showMessage(message, isError = false) {
        messageContainer.innerHTML = message;
        messageContainer.style.color = isError ? 'red' : 'green';
        messageContainer.style.fontWeight = 'bold';
        messageContainer.style.fontSize = '16px';
    }

    // Email validation function
    function validateEmail(email) {
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return emailPattern.test(email);
    }

    // Event listener for the forgot password button
    forgotPasswordButton.addEventListener("click", function(event) {
        event.preventDefault();
        const email = emailInput.value.trim();

        // Step 1: Email validation
        if (!email) {
            showMessage("Please enter an email address.", true);
            return;
        }

        if (!validateEmail(email)) {
            showMessage("Please enter a valid email address.", true);
            return;
        }
        if(validateEmail){
            window.location.href = "authentication-two-steps.html"; 
        }

        // Step 2: Send OTP to email (mocked with a simple simulation)
        if (!otpSent) {
            // Mocking backend API call
            const otp = Math.floor(100000 + Math.random() * 900000); // Generate a random 6-digit OTP
            correctOtp = otp.toString();

            // Simulate sending OTP via API
            console.log(`Sending OTP to ${email}: ${otp}`); // For debugging, remove in production
            
            // Show success message
            showMessage("An OTP has been sent to your email.", false);
            otpSent = true;
            return;
        }

        // Step 3: OTP validation (mocked)
        // In a real-world scenario, you would prompt for OTP and validate here
        showMessage("OTP validated successfully. You can now reset your password.", false);
    });
});
