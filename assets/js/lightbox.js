const lightbox = document.querySelector('.lightbox');
const image = lightbox.querySelector('img');

const show = (link) => {
  image.src = link.href;
  image.alt = link.querySelector('img').alt;
};

document.querySelectorAll('.gallery a').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    show(link);
    lightbox.showModal();
  });
});

lightbox.addEventListener('click', () => lightbox.close());
