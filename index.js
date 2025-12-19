const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav ul');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
});
 let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

document.querySelector(".next").onclick = () => {
    index = (index + 1) % slides.length;
    showSlide(index);
};

document.querySelector(".prev").onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
};

 
setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
}, 5000);
function animateCounter(id, target) {
    let count = 0;
    let element = document.getElementById(id);
    let speed = Math.ceil(target / 100); 

    let interval = setInterval(() => {
        count += speed;
        if(count >= target){
            count = target;
            clearInterval(interval);
        }
        element.textContent = count + (id === 'employees' || id === 'projects' || id === 'clients' ? '+' : '');
    }, 30);
}

 
animateCounter('employees', 100);
animateCounter('offices', 5);
animateCounter('clients', 10);
animateCounter('projects', 2);
