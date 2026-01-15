const videos = document.querySelectorAll('video');
const feed = document.getElementById('feed');
const paywall = document.getElementById('paywall');

const FREE_LIMIT = 2;
let currentIndex = 0;

// проверяем подписку
let isSubscribed = localStorage.getItem('subscribed') === 'true';

function playVideo(index) {
  videos.forEach((v, i) => {
    v.pause();
    if (i === index) {
      v.currentTime = 0;
      v.play();
    }
  });
}

// старт
playVideo(0);

feed.addEventListener('scroll', () => {
  const index = Math.round(feed.scrollTop / window.innerHeight);

  if (index === currentIndex) return;

  // ЕСЛИ НЕ подписан и дошёл до лимита
  if (!isSubscribed && index >= FREE_LIMIT) {
    feed.style.display = 'none';
    paywall.style.display = 'flex';
    return;
  }

  currentIndex = index;
  playVideo(index);
});

function subscribe() {
  localStorage.setItem('subscribed', 'true');
  isSubscribed = true;
  paywall.style.display = 'none';
  feed.style.display = 'block';
  playVideo(currentIndex);
}
