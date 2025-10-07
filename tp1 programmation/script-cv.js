

const skillBars = document.querySelectorAll('.skill-bar .progress');

const animateSkills = () => {
    skillBars.forEach(bar => {
        const level = bar.getAttribute('data-level'); // Récupère le niveau (ex: 90)
        
        // Applique la largeur en pourcentage pour démarrer l'animation CSS
        bar.style.width = level + '%';
    });
};



// Crée un observer pour détecter quand la section "Compétences" est visible
const skillsSection = document.querySelector('.skills');

const observerOptions = {
    root: null, // utilise le viewport comme racine
    threshold: 0.3 // Se déclenche quand 30% de la section est visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Si la section est visible
            animateSkills();
            // On désactive l'observer après le premier déclenchement
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

// Commence à observer la section des compétences
if (skillsSection) {
    observer.observe(skillsSection);
}
function hamburg() {
    document.querySelector('.dropdown').classList.add('active');
}

function cancel() {
    document.querySelector('.dropdown').classList.remove('active');
}
