const contactForm = document.getElementById("contactForm");
const response = document.getElementById("response");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = contactForm.name.value;
  const email = contactForm.email.value;
  const message = contactForm.message.value;

  // For now, we'll just display a thank you message
  response.textContent = `Thank you, ${name}! Your message has been received.`;
  response.style.color = "green";

  // Clear form fields
  contactForm.reset();
});
