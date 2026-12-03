// Menu navigasi untuk tampilan mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Animasi teks profesi/minat
const roles = [
  "Mahasiswa Sistem Informasi",
  "Web Development Enthusiast",
  "UI/UX Design Enthusiast",
  "Technology Learner"
];
const typedRole = document.getElementById("typedRole");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const current = roles[roleIndex];
  typedRole.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeRole, 75);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeRole, 35);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, deleting ? 1300 : 350);
  }
}
typeRole();

// Munculkan elemen saat masuk ke layar
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Tandai menu sesuai bagian yang sedang dibaca
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Efek cahaya mengikuti kursor pada perangkat yang mendukung hover
const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", event => {
  if (event.pointerType === "mouse") {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  }
});

// Tahun otomatis
document.getElementById("year").textContent = new Date().getFullYear();
