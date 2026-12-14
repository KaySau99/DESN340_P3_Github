
const backToTopButton = document.querySelector('.button-back-up');

backToTopButton.addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});