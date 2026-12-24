// Menu on phones
// Fix 2: the CSS looks for "is-open", but the old code added "open".
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.menu');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menu.addEventListener('click', () => setMenu(false));

// Price calculator
// Fix 4: input values are text, so "15" + "20" was "1520". Number() makes it 35.
const boxes = document.querySelectorAll('.pick');

function updateTotal() {
  let total = 0;
  for (const box of boxes) {
    if (box.checked) total += Number(box.value);
  }
  document.getElementById('total').textContent = total;
}
boxes.forEach((box) => box.addEventListener('change', updateTotal));

// Reviews (invented for this demo)
const reviews = [
  'Fast and friendly. My brakes feel new.',
  'They told me what could wait, so I saved money.',
  'Ready the next day, as promised.'
];
let current = 0;

function showReview() {
  document.getElementById('review').textContent = reviews[current];
}
// Fix 5: % goes back to the first review after the last one.
document.getElementById('next').addEventListener('click', () => {
  current = (current + 1) % reviews.length;
  showReview();
});
showReview();

// Contact form
// Fix 9: preventDefault stops the page reload that deleted the message.
// This demo has no server, so nothing is really sent.
document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('form-result').textContent = 'Thank you! This is a demo, so nothing was sent.';
  event.target.reset();
});
