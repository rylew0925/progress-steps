// Get references to the progress bar, buttons, and circles
const progress = document.getElementById('progress');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const circles = document.querySelectorAll('.circle');

// Initialize the current active circle index
let currentActive = 1;

// Event listener for the "Next" button
next.addEventListener('click', () => {
  currentActive++; // Move to the next circle
    if (currentActive > circles.length) {
      currentActive = circles.length;
    }
    update();
});

// Event listener for the "Previous" button
prev.addEventListener('click', () => {
  currentActive--; // Move to the previous circle

  // Ensure the index does not go below 1
  if (currentActive < 1) {
    currentActive = 1;
  }
  update();
});

// Function to update the progress bar and circles based on the current active index
function update() {
  // Loop through each circle and add or remove the 'active' class
  circles.forEach((circle, idx) => {
    if (idx < currentActive) {
      circle.classList.add('active');
    } else {
      circle.classList.remove('active');
    }
  })

  // Calculate the width of the progress bar based on the current active index
  const actives = document.querySelectorAll('.active');

  // Set the width of the progress bar as a percentage of the total number of circles
  progress.style.width = (actives.length - 1) / (circles.length - 1) * 100 + '%';

  // Disable the "Previous" button if the first circle is active, otherwise enable it
  if (currentActive === 1) {
    prev.disabled = true;
  } else if (currentActive === circles.length) {
    next.disabled = true;
  } else {
    prev.disabled = false;
    next.disabled = false;
  }
}