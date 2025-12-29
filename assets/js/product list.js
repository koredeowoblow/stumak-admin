function searchItem() {
    const input = document.getElementById("text-srh").value.toLowerCase();
    const items = document.querySelectorAll(".d tr");
    
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (text.includes(input)) {
        item.style.display = "block"; 
      } else {
        item.style.display = "none";
      }
    });
  }
  
 
  document.querySelectorAll(".d").forEach(item => {
    item.addEventListener("click", function () {
     
      document.querySelectorAll(".d").forEach(i => i.classList.remove("selected"));
      
     
      this.classList.add("selected");
    });
  });

  
  
  document.getElementById("text-srh").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      event.preventDefault();  
      searchItem();  
    }
  });
  
  document.addEventListener('DOMContentLoaded', function () {
    const searchForm = document.getElementById('form');
    const searchBar = document.getElementById('text-srh');
    const errorMessage = document.getElementById('error-message');

    // Listen for the 'submit' event on the form (when Enter is pressed)
    searchForm.addEventListener('submit', function (event) {
        if (searchBar.value.trim() === '') {
            event.preventDefault();  // Prevent form submission
            errorMessage.style.display = 'block'; // Show error message
        }
    });

    // Optional: Prevent Enter key behavior directly in the input field
    searchBar.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' && searchBar.value.trim() === '') {
            event.preventDefault();  // Prevent form submission on empty search
            errorMessage.style.display = 'block'; // Show error message
        }
    });

    // Hide the error message once the user starts typing
    searchBar.addEventListener('input', function () {
        if (searchBar.value.trim() !== '') {
            errorMessage.style.display = 'none'; // Hide error message when input is not empty
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
  // Example data for rows
  const data = Array.from({ length: 12 }, (_, i) => `Row ${i + 1}`);
  const rowsPerPageSelect = document.querySelector(".form-select");
  const pagination = document.querySelector(".pagination");
  const displayInfo = document.querySelector(".d-flex .fs-2:nth-of-type(2)");

  let currentPage = 1; // Current page
  let rowsPerPage = parseInt(rowsPerPageSelect.value); // Rows per page

  // Function to render data
  const renderData = () => {
    // Calculate start and end indices for the current page
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = Math.min(startIndex + rowsPerPage, data.length);

    // Display visible rows
    console.log("Displayed Rows:", data.slice(startIndex, endIndex));

    // Update display info
    displayInfo.textContent = `${startIndex + 1}–${endIndex} of ${data.length}`;
  };

  // Update pagination buttons
  const updatePagination = () => {
    pagination.innerHTML = ""; // Clear pagination

    // Previous button
    const prevLi = document.createElement("li");
    prevLi.classList.add("page-item", "p-1");
    prevLi.innerHTML = `
      <a class="page-link border-0 rounded-circle text-dark fs-6 round-32 d-flex align-items-center justify-content-center"
         href="javascript:void(0)">
        <i class="ti ti-chevron-left"></i>
      </a>`;
    prevLi.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderData();
        updatePagination();
      }
    });
    pagination.appendChild(prevLi);

    // Next button
    const nextLi = document.createElement("li");
    nextLi.classList.add("page-item", "p-1");
    nextLi.innerHTML = `
      <a class="page-link border-0 rounded-circle text-dark fs-6 round-32 d-flex align-items-center justify-content-center"
         href="javascript:void(0)">
        <i class="ti ti-chevron-right"></i>
      </a>`;
    nextLi.addEventListener("click", () => {
      if (currentPage < Math.ceil(data.length / rowsPerPage)) {
        currentPage++;
        renderData();
        updatePagination();
      }
    });
    pagination.appendChild(nextLi);
  };

  // Handle rows per page change
  rowsPerPageSelect.addEventListener("change", (e) => {
    rowsPerPage = parseInt(e.target.value);
    currentPage = 1; // Reset to first page
    renderData();
    updatePagination();
  });

  // Initial render
  renderData();
  updatePagination();
});
