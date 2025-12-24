// Initialize EmailJS
emailjs.init("yfe39M6KUdpvQ45Xv"); // public key

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get values
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  // -------- VALIDATION --------
  if (name === "") {
    alert("Please enter your name");
    return;
  }

  if (email === "") {
    alert("Please enter your email");
    return;
  }

  if (message === "") {
    alert("Please enter a message");
    return;
  }

  // Email format check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address");
    return;
  }

  // -------- SEND EMAIL --------
  emailjs.sendForm(
    "service_0auof2s",
    "template_nrav1go",
    form
  ).then(
    function () {
      alert("Message sent successfully!");
      form.reset();
    },
    function (error) {
      alert("Failed to send message!");
      console.log(error);
    }
  );
});
