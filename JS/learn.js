// Get the toggle button by its ID
const switchBtn = document.getElementById("btn");

// Retrieve the saved icon (theme state) from local storage
const word = localStorage.getItem("word");

// Set the button's inner HTML to the saved icon
switchBtn.innerHTML = word;

// Check the saved value and apply the corresponding theme
if (word === `<i class="fas fa-moon"></i>`) {

  // If the icon is moon, that means the light mode was active
  document.body.classList.add("light-mode");
} else if (word === `<i class="fas fa-sun"></i>`) {

  // If the icon is sun, that means dark mode was active
  document.body.classList.remove("light-mode");
} else {

  // If no value is saved (first visit), default to dark mode
  switchBtn.innerHTML = `<i class="fas fa-sun"></i>`;
  localStorage.setItem("word", `<i class="fas fa-sun"></i>`);
}

// Add a click event listener to toggle the theme
switchBtn.addEventListener("click", () => {

  // Toggle the light mode class on the body
  document.body.classList.toggle("light-mode");

  // Update the icon and save the new preference in local storage
  if (document.body.classList.contains("light-mode")) {

    // If light mode is now active, show the moon icon
    switchBtn.innerHTML = `<i class="fas fa-moon"></i>`;
    localStorage.setItem("word", `<i class="fas fa-moon"></i>`);
  } else {
    
    // If dark mode is now active, show the sun icon
    switchBtn.innerHTML = `<i class="fas fa-sun"></i>`;
    localStorage.setItem("word", `<i class="fas fa-sun"></i>`);
  }
});
