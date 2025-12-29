document.addEventListener('DOMContentLoaded', function() {
    const signUpButton = document.getElementById('sign');
    
    signUpButton.addEventListener('click', function(event) {
      event.preventDefault(); 
      // Get the form elements (name, email, and password fields)
      const nameInput = document.getElementById('exampleInputtext');
      const emailInput = document.getElementById('exampleInputEmail1');
      const passwordInput = document.getElementById('exampleInputPassword1');
      
      // Clear any existing error messages
      clearErrors();
  
      // Validate name
      const nameValue = nameInput.value.trim();
      let isValid = true;
      
      if (nameValue === '') {
        displayError(nameInput, 'Name is required.');
        isValid = false;
      }
  
      // Validate email
      const emailValue = emailInput.value.trim();
      const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      if (emailValue === '') {
        displayError(emailInput, 'Email is required.');
        isValid = false;
      } else if (!emailPattern.test(emailValue)) {
        displayError(emailInput, 'Please enter a valid email address.');
        isValid = false;
      }
  
      // Validate password
      const passwordValue = passwordInput.value.trim();
      if (passwordValue === '') {
        displayError(passwordInput, 'Password is required.');
        isValid = false;
      }
  
     
      if (isValid) {
        // Redirect to another page
        window.location.href = "authentication-forgot-password.html"; 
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
      const nameInput = document.getElementById('exampleInputtext');
      const emailInput = document.getElementById('exampleInputEmail1');
      const passwordInput = document.getElementById('exampleInputPassword1');
      nameInput.style.borderColor = '';
      emailInput.style.borderColor = '';
      passwordInput.style.borderColor = '';
  
      // Remove any previous error messages
      const existingErrors = document.querySelectorAll('.text-danger');
      existingErrors.forEach(function(error) {
        error.remove();
      });
    }
  });
  