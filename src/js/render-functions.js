import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const loadMoreBtn = document.querySelector('.load-more');

const lightbox = GLightbox({
  selector: '.gallery a',
  loop: true,
});

function escapeAttr(value = '') {
  return String(value).replace(/"/g, '&quot;');
}

export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => {
        const safeTags = escapeAttr(tags);
        return `
      <li class="gallery-item">
        <a class="gallery-link" href="${escapeAttr(largeImageURL)}" data-description="${safeTags}">
          <img
            class="gallery-image"
            src="${escapeAttr(webformatURL)}"
            alt="${safeTags}"
          />
        </a>
        <div class="info">
          <p class="info-item"><b>Likes</b><span>${likes}</span></p>
          <p class="info-item"><b>Views</b><span>${views}</span></p>
          <p class="info-item"><b>Comments</b><span>${comments}</span></p>
          <p class="info-item"><b>Downloads</b><span>${downloads}</span></p>
        </div>
      </li>
    `;
      }
    )
    .join('');

  gallery?.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}

export function clearGallery() {
  if (gallery) {
    gallery.innerHTML = '';
  }
}

export function showLoader() {
  loader?.classList.remove('is-hidden');
}

export function hideLoader() {
  loader?.classList.add('is-hidden');
}

export function showLoadMoreButton() {
  loadMoreBtn?.classList.remove('is-hidden');
}

export function hideLoadMoreButton() {
  loadMoreBtn?.classList.add('is-hidden');
}