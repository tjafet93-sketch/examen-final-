const date = new Date()
document.getElementById("year").innerText = date.getFullYear()

// Write your Js code here 

// MENU HAMBURGUESA
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav__list');

menuToggle.addEventListener('click', () => {
    navList.classList.toggle('nav--open');
});