// Ensure the document is loaded before attaching event listeners
document.addEventListener('DOMContentLoaded', function() {
  
    // Photo Plus Icon (For photo upload or taking a photo)
    const photoIcon = document.querySelector('a i.ti-photo-plus');
    if (photoIcon) {
      photoIcon.parentElement.addEventListener('click', function() {
        console.log("Photo icon clicked! Open file selector or camera.");
        // Here, you can open a file input or camera for the user to take/upload a photo
        // For example, open a file input dialog (to upload a photo)
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*'; // Accept image files
        fileInput.click();
        
        // Handle file input change event
        fileInput.addEventListener('change', function(event) {
          const file = event.target.files[0];
          if (file) {
            console.log("Photo selected:", file.name);
            // You can preview the selected photo here or upload it to the server
          }
        });
      });
    }
  
    // Paperclip Icon (For file attachment)
    const paperclipIcon = document.querySelector('a i.ti-paperclip');
    if (paperclipIcon) {
      paperclipIcon.parentElement.addEventListener('click', function() {
        console.log("Paperclip icon clicked! Open file attachment dialog.");
        // Similar to the photo icon, allow the user to select any type of file
        const fileInput = document.createElement('input');
        fileInput.type = 'file'; // Let users attach any type of file
        fileInput.click();
  
        // Handle file input change event
        fileInput.addEventListener('change', function(event) {
          const file = event.target.files[0];
          if (file) {
            console.log("File selected:", file.name);
            // Handle the uploaded file here (e.g., upload to the server)
          }
        });
      });
    }
  
    // Microphone Icon (For voice recording)
    const microphoneIcon = document.getElementById('microphone-icon');
    if (microphoneIcon) {
      microphoneIcon.addEventListener('click', function() {
        console.log("Microphone icon clicked! Start or stop voice recording.");
        
        // To handle voice recording, you can use the MediaRecorder API
        // Check if the browser supports it
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          
          // Ask for permission to access the microphone
          navigator.mediaDevices.getUserMedia({ audio: true })
            .then(function(stream) {
              const mediaRecorder = new MediaRecorder(stream);
              let chunks = [];
              
              mediaRecorder.ondataavailable = function(event) {
                chunks.push(event.data);
              };
  
              mediaRecorder.onstop = function() {
                const audioBlob = new Blob(chunks, { type: 'audio/wav' });
                const audioUrl = URL.createObjectURL(audioBlob);
                const audio = new Audio(audioUrl);
                audio.play();
                console.log("Recording stopped, playing the audio.");
              };
  
              // Toggle the microphone icon for start/stop recording
              if (mediaRecorder.state === "inactive") {
                mediaRecorder.start();
                console.log("Recording started...");
                microphoneIcon.classList.add("text-danger"); // Change icon color to red (active)
              } else {
                mediaRecorder.stop();
                console.log("Recording stopped.");
                microphoneIcon.classList.remove("text-danger"); // Remove red color (inactive)
              }
            })
            .catch(function(error) {
              console.error("Error accessing the microphone:", error);
              alert("Unable to access microphone. Please grant permission.");
            });
        } else {
          alert("Your browser does not support media recording.");
        }
      });
    }
  
  });
  