const lightbox = document.querySelector('.lightbox');
const image = lightbox.querySelector('img');
const links = [...document.querySelectorAll('.gallery a')];
let current = 0;

const show = (index) => {
  current = (index + links.length) % links.length;
  image.src = links[current].href;
  image.alt = links[current].querySelector('img').alt;
};

links.forEach((link, index) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    show(index);
    lightbox.showModal();
  });
});

lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));

lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});

lightbox.addEventListener('click', (event) => {
  if (!event.target.closest('.lightbox-nav')) lightbox.close();
});
