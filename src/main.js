import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions.js';

const PER_PAGE = 15;
const MAX_PIXABAY_HITS = 500;
const END_OF_RESULTS_MESSAGE =
  "We're sorry, but you've reached the end of search results.";

const form = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.load-more');

let currentQuery = '';
let page = 1;
let totalPages = 0;

hideLoadMoreButton();

form.addEventListener('submit', async event => {
  event.preventDefault();

  const query = event.currentTarget.elements['search-text'].value.trim();

  clearGallery();
  hideLoadMoreButton();

  if (!query) {
    iziToast.warning({
      message: 'Please enter a search query!',
      position: 'topRight',
    });
    return;
  }

  currentQuery = query;
  page = 1;
  totalPages = 0;

  showLoader();

  try {
    const { hits, totalHits } = await getImagesByQuery(currentQuery, page);

    if (hits.length === 0) {
      iziToast.error({
        message:
          'Sorry, there are no images matching your search query. Please try again!',
        position: 'topRight',
      });
      return;
    }

    createGallery(hits);

    const availableHits = Math.min(totalHits, MAX_PIXABAY_HITS);
    totalPages = Math.ceil(availableHits / PER_PAGE);

    if (page < totalPages) {
      showLoadMoreButton();
    } else {
      iziToast.info({
        position: 'topRight',
        message: END_OF_RESULTS_MESSAGE,
      });
    }
  } catch {
    iziToast.error({
      message: 'Something went wrong. Please try again!',
      position: 'topRight',
    });
  } finally {
    hideLoader();
  }
});

loadMoreBtn?.addEventListener('click', async () => {
  page += 1;
  hideLoadMoreButton();
  showLoader();

  try {
    const { hits, totalHits } = await getImagesByQuery(currentQuery, page);

    if (hits.length === 0) {
      iziToast.info({
        position: 'topRight',
        message: END_OF_RESULTS_MESSAGE,
      });
      return;
    }

    createGallery(hits);

    const firstCard = document.querySelector('.gallery')?.firstElementChild;
    if (firstCard) {
      const { height: cardHeight } = firstCard.getBoundingClientRect();
      window.scrollBy({
        top: cardHeight * 2,
        behavior: 'smooth',
      });
    }

    const availableHits = Math.min(totalHits, MAX_PIXABAY_HITS);
    totalPages = Math.ceil(availableHits / PER_PAGE);

    if (page >= totalPages) {
      iziToast.info({
        position: 'topRight',
        message: END_OF_RESULTS_MESSAGE,
      });
    } else {
      showLoadMoreButton();
    }
  } catch {
    page -= 1;
    showLoadMoreButton();
    iziToast.error({
      message: 'Something went wrong. Please try again!',
      position: 'topRight',
    });
  } finally {
    hideLoader();
  }
});