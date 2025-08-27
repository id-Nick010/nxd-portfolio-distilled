
// nav bar
const burger = document.querySelector('.burger');
const navbar = document.querySelector('.nav-bar');

burger.addEventListener('click', () => {
    navbar.classList.toggle('active');
})