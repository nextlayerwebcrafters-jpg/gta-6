// CTA scroll to trailer
document.getElementById('watchTrailer').addEventListener('click', function () {
	document.getElementById('trailer').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Subscription form handling
const form = document.getElementById('subscribeForm');
const emailInput = document.getElementById('email');
const msg = document.getElementById('formMessage');

form.addEventListener('submit', function (e) {
	e.preventDefault();
	const email = emailInput.value.trim();
	if (!validateEmail(email)) {
		showMessage('Please enter a valid email address.', true);
		return;
	}
	// Simulate async submission
	showMessage('Submitting...', false);
	setTimeout(() => {
		form.reset();
		showMessage('Thank you for subscribing!', false, true);
	}, 900);
});

function validateEmail(email) {
	const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return re.test(email);
}

function showMessage(text, isError = false, successPulse = false) {
	msg.textContent = text;
	msg.style.color = isError ? '#ff6b6b' : getComputedStyle(document.documentElement).getPropertyValue('--muted').trim() || '#bfc3c7';
	if (successPulse) {
		msg.animate([
			{ transform: 'scale(0.98)', opacity: 0.6 },
			{ transform: 'scale(1.03)', opacity: 1 },
			{ transform: 'scale(1)', opacity: 1 }
		], { duration: 700, easing: 'ease-out' });
	}
}
