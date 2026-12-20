const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

setTimeout(getData, 2500);

function getData() {
  header.innerHTML =
    '<img src="https://i.pinimg.com/1200x/2c/6b/02/2c6b021a69919765b6ac2ee4ae302d98.jpg" alt="Laptop" />';
  title.innerHTML = 'Chasing the Horizon';
  excerpt.innerHTML =
    'A glimpse into calm skies and endless possibilities where light breaks through the clouds.';
  profile_img.innerHTML =
    '<img src="https://i.pinimg.com/736x/f1/2b/11/f12b11d60749fbd2a1183b512ba0ef2e.jpg" alt="John Doe" />';
  name.innerHTML = 'M Sagar';
  date.innerHTML = 'sept 27, 2006';

  animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'));
  animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'));
}
