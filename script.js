// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Search Functionality
document.querySelector('.search-box button')?.addEventListener('click', function() {
    let location = document.querySelector('.search-box input').value;
    alert(`Searching properties in ${location || "Ahmedabad"}...`);
});

// WhatsApp Chat
function whatsappChat() {
    window.open('https://wa.me/919876543210', '_blank');
}

// Form Validation
document.querySelector('form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Our team will contact you soon.');
    this.reset();
});