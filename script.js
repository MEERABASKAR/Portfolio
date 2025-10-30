// Show current year
document.getElementById("year").textContent = new Date().getFullYear();

// Download resume
document.getElementById("download").addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = "Resume.pdf"; // Place your resume file in the same folder
  a.download = "MeeraB_Resume.pdf";
  a.click();
});

// Fake contact form submit (demo)
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = e.target.name.value;
  alert(`Thank you ${name}! Your message has been sent (demo).`);
  e.target.reset();
});
