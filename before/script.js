// Menu on phones
document.querySelector('.menu-button').addEventListener('click', function () {
  document.querySelector('.menu').classList.toggle('open');
});

// Price calculator
document.querySelectorAll('.pick').forEach(function (box) {
  box.addEventListener('change', function () {
    let total = '';
    document.querySelectorAll('.pick:checked').forEach(function (picked) {
      total += picked.value;
    });
    document.getElementById('total').textContent = total;
  });
});

// Reviews (invented for this demo)
const reviews = [
  'Fast and friendly. My brakes feel new.',
  'They told me what could wait, so I saved money.',
  'Ready the next day, as promised.'
];
let current = 0;
document.getElementById('review').textContent = reviews[current];
document.getElementById('next').addEventListener('click', function () {
  current = current + 1;
  document.getElementById('review').textContent = reviews[current];
});

// Contact form
document.getElementById('contact-form').addEventListener('submit', function () {
  document.getElementById('form-result').textContent = 'Thank you! We will answer today.';
});
