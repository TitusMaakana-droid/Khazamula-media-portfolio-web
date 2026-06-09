/*/const Themelogic = 'UserTheme';
const htmlElement = document.documentElement;

const toggleBtn = document.querySelector(".btn");
const htmlRoot = document.querySelector("html");

toggleBtn.addEventListener("click", () => {
htmlRoot.classList.toggle("switch");
});

//Function to set the theme
function setLightDarkTheme(theme) {
    htmlElement.setAttribute =('UserTheme',theme);
    localStorage.setItem(Themelogic,theme);
};*/

// check for saved 'darkMode' in localStorage
let darkMode = localStorage.getItem('darkMode'); 
const darkModeToggle = document.querySelector('#dark-mode-toggle');

const syncToggleState = () => {
  if (darkModeToggle) {
    const enabled = document.body.classList.contains('darkmode');
    darkModeToggle.setAttribute('aria-pressed', String(enabled));
    darkModeToggle.setAttribute('title', enabled ? 'Switch to light mode' : 'Switch to dark mode');
  }
};

const enableDarkMode = () => {
  // 1. Add the class to the body
  document.body.classList.add('darkmode');
  // 2. Update darkMode in localStorage
  localStorage.setItem('darkMode', 'enabled');
  syncToggleState();
}

const disableDarkMode = () => {
  // 1. Remove the class from the body
  document.body.classList.remove('darkmode');
  // 2. Update darkMode in localStorage 
  localStorage.setItem('darkMode', null);
  syncToggleState();
}
 
// If the user already visited and enabled darkMode
// start things off with it on
if (darkMode === 'enabled') {
  enableDarkMode();
} else {
  syncToggleState();
}

// When someone clicks the button
if (darkModeToggle) {
  darkModeToggle.addEventListener('click', () => {
    darkMode = localStorage.getItem('darkMode'); 
    
    if (darkMode !== 'enabled') {
      enableDarkMode();
    } else {  
      disableDarkMode(); 
    }
  });
}

