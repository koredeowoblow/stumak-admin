document.addEventListener('DOMContentLoaded', function() {

  // Get references to the elements
  const uploadButton = document.querySelector('.card-body .btn-primary');
  const resetButton = document.querySelector('.card-body .btn.bg-danger-subtle');
  const profileImage = document.querySelector('.card-body img');
  const fileInput = document.createElement('input');
  
  // Set the file input to accept image files
  fileInput.type = 'file';
  fileInput.accept = 'image/jpeg, image/png, image/gif';

  // When the Upload button is clicked, trigger the file input to open
  uploadButton.addEventListener('click', function() {
    fileInput.click(); // Open the file selection dialog
  });

  // When the file input changes (user selects a file)
  fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
      // Check if the file is an image (JPG, PNG, GIF)
      const reader = new FileReader();
      reader.onload = function(e) {
        // Preview the selected image
        profileImage.src = e.target.result;
      };
      reader.readAsDataURL(file); // Read the file as a data URL (base64 image)
    } else {
      console.log("No file selected.");
    }
  });

  // When the Reset button is clicked, revert to the default image
  resetButton.addEventListener('click', function() {
    // Reset the profile image to the original one
    profileImage.src = "../assets/images/profile/user-1.jpg"; // Your default image path
    console.log("Profile image reset.");
  });

});





//  <div class="col-sm-6 col-lg-3">
//                         <h6 class="card-subtitle">(Click on image)</h6>
//                       </div>
//                       <div class="card-body p-3">
//                         < <button type="submit" class="btn btn-primary img-fluid model_img" id="sa-success">
//                     Post
//                   </button>  
//                       </div>
//                     </div>
//                   </div> 