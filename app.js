const typingTarget = document.getElementById('typing-text');
const phrase = "Elite Legal Representation.";
let i = 0;

function fastType() {
    if (i < phrase.length) {
        typingTarget.innerHTML += phrase.charAt(i);
        i++;
        setTimeout(fastType, 25); // Ultra-fast speed
    }
}

// Initialize animations
window.onload = () => {
    fastType();
};

// Scroll Reveal functionality
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
            el.classList.add('active');
        }
    });
});