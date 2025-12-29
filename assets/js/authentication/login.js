// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get the Sign In button
    const signInButton = document.getElementById('sign');
    
    // Listen for the click event on the Sign In button
    signInButton.addEventListener('click', function(event) {
      event.preventDefault(); // Prevent default form submission (page reload)
      
      // Get the form elements (username and password fields)
      const usernameInput = document.getElementById('username');
      const passwordInput = document.getElementById('exampleInputPassword1');
      
      // Clear any existing error messages
      clearErrors();
  
      // Validate username
      const usernameValue = usernameInput.value.trim();
      let isValid = true;
      
      if (usernameValue === '') {
        displayError(usernameInput, 'Username is required.');
        isValid = false;
      }
  
      // Validate password
      const passwordValue = passwordInput.value.trim();
      if (passwordValue === '') {
        displayError(passwordInput, 'Password is required.');
        isValid = false;
      }
  
      // If everything is valid, you can proceed with form submission logic
      if (isValid) {
        window.location.href='overview.html'
      }
    });
  
    // Helper function to display error messages
    function displayError(inputElement, message) {
      // Create a new error message div
      const errorMessage = document.createElement('div');
      errorMessage.classList.add('text-danger');
      errorMessage.textContent = message;
      
      // Insert the error message after the input field
      inputElement.insertAdjacentElement('afterend', errorMessage);
      
      // Change the border color of the input field to indicate an error
      inputElement.style.borderColor = 'red';
    }
  
    // Helper function to clear any previous error messages
    function clearErrors() {
      // Reset border colors of the input fields
      const usernameInput = document.getElementById('username');
      const passwordInput = document.getElementById('exampleInputPassword1');
      usernameInput.style.borderColor = '';
      passwordInput.style.borderColor = '';
  
      // Remove any previous error messages
      const existingErrors = document.querySelectorAll('.text-danger');
      existingErrors.forEach(function(error) {
        error.remove();
      });
    }
  });
  