// Select DOM elements
const usernameInput = document.getElementById("username");
const saveBtn = document.getElementById("save-btn");
const clearBtn = document.getElementById("clear-btn");
const displayName = document.getElementById("display-name");

// Function to display greeting
function displayGreeting(name) {
  displayName.textContent = name
    ? `Greetings, ${name}!`
    : "No name saved yet.";
}

// Load saved name from localStorage
window.addEventListener("load", () => {
  const savedName = localStorage.getItem("username");
  if (savedName) {
    displayGreeting(savedName);
  } else {
    displayGreeting(null);
  }
});

// Save name to localStorage
saveBtn.addEventListener("click", () => {
  const name = usernameInput.value.trim();
  if (name) {
    localStorage.setItem("username", name);
    displayGreeting(name);
    usernameInput.value = "";
  } else {
    alert("Please enter a name before saving!");
  }
});

// Clear saved name
clearBtn.addEventListener("click", () => {
  localStorage.removeItem("username");
  displayGreeting(null);
});
