const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 30);

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((diff / (1000 * 60)) % 60));
  const seconds = Math.max(0, Math.floor((diff / 1000) % 60));

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

const form = document.getElementById('subscribeForm');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = form.email.value.trim();
  if (!email) return;
  alert(`Terima kasih! Kami akan mengirim pemberitahuan ke ${email}.`);
  form.reset();
});
