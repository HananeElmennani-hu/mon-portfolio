
const dropdown = document.querySelector(".dropdown");
const body = document.body;

function hamburg() {
    dropdown.style.transform = "translateY(0px)";
    body.style.overflow = "hidden"; // Prevent scrolling when menu is open
}

function cancel() {
    dropdown.style.transform = "translateY(-500px)";
    body.style.overflow = "auto"; // Re-enable scrolling
    body.style.overflowX = "hidden";
}

window.hamburg = hamburg;
window.cancel = cancel;




const typewriterElement = document.getElementById("typewriter-text");
const words = ["développeuse", "designer", "créatrice", "innovatrice"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriterEffect() {
    const currentWord = words[wordIndex];
    let displayText = '';

    if (isDeleting) {
        // Deleting: remove characters one by one
        displayText = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Typing: add characters one by one
        displayText = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    typewriterElement.textContent = displayText;
    
    // Add blinking cursor effect class while typing/deleting
    typewriterElement.classList.add('typing'); 

    let typingSpeed = isDeleting ? 70 : 150; // Faster deletion

    if (!isDeleting && charIndex === currentWord.length) {
        // Finished typing the word, pause before deleting
        typingSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Finished deleting the word, move to the next word
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typingSpeed = 500; // Pause before starting the next word
    }

    setTimeout(typeWriterEffect, typingSpeed);
}

// Start the typewriter after a short delay
document.addEventListener("DOMContentLoaded", () => {
    // Remove the CSS typewriter logic from the HTML (it's no longer needed)
    typeWriterEffect();
});




const themeToggle = document.querySelector('.theme-toggle');

themeToggle.addEventListener('click', () => {
    // Toggle the 'dark-mode' class on the body
    body.classList.toggle('dark-mode');
    
    // Change the icon based on the current mode
    if (body.classList.contains('dark-mode')) {
        themeToggle.classList.replace('fa-moon', 'fa-sun'); // Show sun icon in dark mode
    } else {
        themeToggle.classList.replace('fa-sun', 'fa-moon'); // Show moon icon in light mode
    }
});


const progressBar = document.getElementById('progress-bar');

window.addEventListener('scroll', () => {
    // Calculate how far the user has scrolled
    const scrollTop = document.documentElement.scrollTop;
    // Calculate the total scrollable height
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Calculate the percentage
    const scrolled = (scrollTop / scrollHeight) * 100;
    
    // Set the width of the progress bar
    progressBar.style.width = scrolled + '%';
});


const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');

themeToggle.addEventListener('click', () => {
    // 1. Toggle the 'dark-mode' class on the body
    body.classList.toggle('dark-mode');
    
    // 2. Change the icon based on the current mode
    if (body.classList.contains('dark-mode')) {
        // If it's dark, show the sun icon
        themeToggle.classList.replace('fa-moon', 'fa-sun'); 
    } else {
        // If it's light, show the moon icon
        themeToggle.classList.replace('fa-sun', 'fa-moon'); 
    }
});

// Add your existing hamburger functions here as well:
// function hamburg() { ... }
// function cancel() { ... }
// ... (Your other JavaScript code)