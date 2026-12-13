const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.getElementById("copyProfile").addEventListener("click", async () => {
  const feedback = document.getElementById("copyFeedback");
  const profileUrl = "https://www.linkedin.com/in/arvind-kumar-961427122/";
  try {
    await navigator.clipboard.writeText(profileUrl);
    feedback.textContent = "LinkedIn profile link copied.";
  } catch {
    feedback.textContent = profileUrl;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
