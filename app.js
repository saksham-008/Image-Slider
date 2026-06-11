const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentSlide = 0;


function next() {
    let nextSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].style.display = 'none';
    slides[nextSlide].style.display = 'block';
    currentSlide = nextSlide;
}

nextBtn.addEventListener('click', next);

prevBtn.addEventListener('click', function() {
    let prevSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].style.display = 'none';
    slides[prevSlide].style.display = 'block';
    currentSlide = prevSlide;
});

setInterval(next, 3000); // Change slide every 3 seconds