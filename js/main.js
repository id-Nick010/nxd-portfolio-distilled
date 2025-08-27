
// nav bar
const burger = document.querySelector('.burger');
const navbar = document.querySelector('.nav-bar');

burger.addEventListener('click', () => {
    navbar.classList.toggle('active');
})

const tabBtns = Array.from(document.getElementsByClassName("tab-link"));
const panels = Array.from(document.getElementsByClassName("tab-content"));
console.log(panels);
  tabBtns.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs and panels
      tabBtns.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      // Add active class to clicked tab and corresponding panel
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });
