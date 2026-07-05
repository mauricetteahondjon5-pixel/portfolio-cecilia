// ========== TYPED TEXT ==========
const typedTextSpan = document.querySelector('.typed-text');
if (typedTextSpan) {
  typedTextSpan.textContent = 'Étudiante en Marketing Digital & E-Business';
}

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ========== GESTION PAGES (SPA) ==========
const pages = {
  home: document.getElementById("home-page"),
  about: document.getElementById("about-page"),
  skills: document.getElementById("skills-page"),
  projects: document.getElementById("projects-page"),
  contact: document.getElementById("contact-page")
};

function showPage(pageId) {
  Object.values(pages).forEach(page => {
    if (page) page.classList.remove("active-page");
  });
  if (pages[pageId]) pages[pageId].classList.add("active-page");
  window.scrollTo({ top: 0, behavior: "smooth" });
  requestAnimationFrame(() => {
    refreshRevealElements();
  });
}

document.querySelectorAll("[data-nav]").forEach(el => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const navValue = el.getAttribute("data-nav");
    if (navValue === "home") showPage("home");
    else if (navValue === "about") showPage("about");
    else if (navValue === "skills") showPage("skills");
    else if (navValue === "projects") showPage("projects");
    else if (navValue === "contact") showPage("contact");

    document.body.classList.remove("nav-open");
    if (navLinks) navLinks.classList.remove("open");
  });
});

// ========== MENU MOBILE ==========
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

if (burger) {
  burger.addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
    navLinks.classList.toggle("open");
  });
}

if (navLinks) {
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      navLinks.classList.remove("open");
    });
  });
}

// ========== SCROLL REVEAL ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      if (entry.target.classList && entry.target.classList.contains("skill-card")) {
        const progressBar = entry.target.querySelector(".skill-progress");
        if (progressBar && !progressBar.style.width) {
          const widthVal = progressBar.getAttribute("data-width");
          if (widthVal) progressBar.style.width = widthVal + "%";
        }
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

function refreshRevealElements() {
  observer.disconnect();
  document.querySelectorAll("[data-reveal]").forEach(el => {
    el.classList.remove("visible");
    const progressBar = el.querySelector(".skill-progress");
    if (progressBar) {
      progressBar.removeAttribute("style");
    }
    observer.observe(el);
  });
}

refreshRevealElements();

// ========== MODAL CV ==========
const modal = document.getElementById("cvModal");
const showCvBtn = document.getElementById("showCvBtn");
const closeModal = document.querySelector(".close-modal");
const cvIframe = document.getElementById("cvIframe");
const pdfPath = "cv/CV_Cecilia.pdf";

if (showCvBtn) {
  showCvBtn.addEventListener("click", () => {
    if (cvIframe) cvIframe.src = pdfPath;
    modal.style.display = "flex";
  });
}

if (closeModal) {
  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
    setTimeout(() => { if (cvIframe) cvIframe.src = ""; }, 300);
  });
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    setTimeout(() => { if (cvIframe) cvIframe.src = ""; }, 300);
  }
});

// ========== REDIRECTION VERS PAGES DE DÉTAILS ==========
// Écouter les clics sur les boutons "Voir le projet" et les cartes
function setupProjectListeners() {
  // Boutons "Voir le projet"
  const viewButtons = document.querySelectorAll('.view-details-btn');
  viewButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectId = btn.getAttribute('data-project');
      if (projectId) {
        window.location.href = `projet-${projectId}.html`;
      }
    });
  });

  // Cliquer sur la carte entière (sauf si on clique sur le bouton)
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Ne pas rediriger si on clique sur le bouton
      if (e.target.closest('.view-details-btn')) return;
      const projectId = card.getAttribute('data-project-id');
      if (projectId) {
        window.location.href = `projet-${projectId}.html`;
      }
    });
  });
}

// ========== FORMULAIRE DE CONTACT ==========
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value;
    alert(`Merci ${name} ! Votre message a bien été envoyé. Je vous répondrai dans les plus brefs délais.`);
    contactForm.reset();
  });
}

// ========== ANIMATION PHOTO PROFIL ==========
const profileImg = document.getElementById("profileImg");
if (profileImg) {
  setInterval(() => {
    profileImg.style.boxShadow = '0 0 20px rgba(255,26,26,0.9)';
    setTimeout(() => {
      profileImg.style.boxShadow = '0 0 30px rgba(255,26,26,0.5)';
    }, 800);
  }, 2500);
}
// ========== GESTION DU PARAMÈTRE URL POUR REDIRIGER VERS PROJETS ==========
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

// Vérifier si on vient d'une page projet
const pageParam = getUrlParameter('page');
if (pageParam === 'projects') {
  // Attendre que la page soit chargée puis afficher la section projets
  setTimeout(() => {
    showPage("projects");
    // Nettoyer l'URL sans recharger la page
    const newUrl = window.location.pathname;
    window.history.pushState({}, '', newUrl);
  }, 100);
}
// ========== INITIALISATION ==========
showPage("home");
setupProjectListeners();

// ===== MENU TÉLÉPHONE (WhatsApp / Appel) =====
document.addEventListener('DOMContentLoaded', function() {
  const phoneCard = document.getElementById('phoneCard');
  const phoneActions = document.getElementById('phoneActions');
  const phoneToggle = document.getElementById('phoneToggle');

  if (phoneCard && phoneActions) {
    phoneCard.addEventListener('click', function(e) {
      // Empêche la propagation pour ne pas fermer immédiatement
      e.stopPropagation();
      
      // Toggle du menu
      phoneActions.classList.toggle('open');
      
      // Change la flèche
      const icon = phoneToggle.querySelector('i');
      if (phoneActions.classList.contains('open')) {
        icon.className = 'fas fa-chevron-up';
      } else {
        icon.className = 'fas fa-chevron-down';
      }
    });

    // Fermer le menu si on clique ailleurs
    document.addEventListener('click', function(e) {
      if (!phoneCard.contains(e.target) && !phoneActions.contains(e.target)) {
        phoneActions.classList.remove('open');
        const icon = phoneToggle.querySelector('i');
        icon.className = 'fas fa-chevron-down';
      }
    });
  }
});

// Dans script.js, ajouter :
if (projectId === 'graphisme') {
  window.location.href = 'creatif.html';
}