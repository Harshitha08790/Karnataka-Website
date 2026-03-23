// 1. Navbar — add dark background when scrolled
window.addEventListener('scroll', function () {
  var navbar = document.getElementById('navbar');
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// 2. Hamburger menu open/close
document.getElementById('hamburger').addEventListener('click', function () {
  document.getElementById('navLinks').classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// 3. Scroll reveal — cards and sections fade in when visible
var allReveal = document.querySelectorAll('.card, .culture-card, .fact-card, .about-grid, .lang-card, .stat');

allReveal.forEach(function (el) {
  el.classList.add('reveal');
});
function runReveal() {
  allReveal.forEach(function (el) {
    var top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 70) {
      el.classList.add('show');
    }
  });
}
window.addEventListener('scroll', runReveal);
window.addEventListener('load', runReveal);
// 4. Count-up animation for stat numbers
var statEls = document.querySelectorAll('.stat .num');
var counted = false;
function countUp(el) {
  var target = parseInt(el.textContent);
  var current = 0;
  var step = Math.ceil(target / 40);
  var timer = setInterval(function () {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = current;
    }
  }, 40);
}
window.addEventListener('scroll', function () {
  if (counted) return;
  var statsBox = document.querySelector('.stats');
  if (statsBox && statsBox.getBoundingClientRect().top < window.innerHeight - 50) {
    statEls.forEach(countUp);
    counted = true;
  }
});
