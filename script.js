// --- Variables globales ---
let currentPage = 0;
const totalPages = 16; // pages 0 à 13
const container = document.getElementById('pagesContainer');
const burgerButton = document.getElementById('burgerButton');
const sideMenu = document.getElementById('sideMenu');

// Verrou pour éviter des scrolls multiples trop rapides
let isScrolling = false;
const scrollDelay = 800; // ms

// --- Fonctions de navigation ---
function updatePage() {
  let transformValue = '';
  switch (currentPage) {
    case 0:
      transformValue = 'translate(0, 0)';
      break;
    case 1:
      transformValue = 'translate(0, -100vh)';
      break;
    case 2:
      transformValue = 'translate(0, -200vh)';
      break;
    case 3:
      transformValue = 'translate(0, -300vh)';
      break;
    case 4:
      transformValue = 'translate(0, -400vh)';
      break;
    case 5:
      transformValue = 'translate(-0, -500vh)';
      break;
    case 6:
      transformValue = 'translate(-0, -600vh)';
      break;
    case 7:
      transformValue = 'translate(-0, -700vh)';
      break;
    case 8:
      transformValue = 'translate(-0, -800vh)';
      break;
    case 9:
      transformValue = 'translate(-0, -900vh)';
      break;
    case 10:
      transformValue = 'translate(-100vw, -900vh)';
      break;
    case 11:
      transformValue = 'translate(-200vw, -900vh)';
      break;
    case 12:
      transformValue = 'translate(-200vw, -1000vh)';
      break;
    case 13:
      transformValue = 'translate(-200vw, -1100vh)';
      break;
    case 14:
      transformValue = 'translate(-200vw, -1200vh)';
      break;
    case 15:
      transformValue = 'translate(-200vw, -1300vh)';
      break;
  }
  container.style.transform = transformValue;
}

// Accéder directement à une page via menu
function goToPage(index) {
  currentPage = index;
  updatePage();
  // Fermer le menu après le clic
  burgerButton.classList.remove('open');
  return false; // pour empêcher un éventuel href de naviguer
}

// --- Gestion du scroll à la molette ---
document.addEventListener('wheel', (event) => {
  event.preventDefault();
  if (isScrolling) return;
  isScrolling = true;

  if (event.deltaY > 0) {  // molette vers le bas
    if (currentPage < totalPages - 1) {
      currentPage++;
    }
  } else { // molette vers le haut
    if (currentPage > 0) {
      currentPage--;
    }
  }

  updatePage();

  setTimeout(() => {
    isScrolling = false;
  }, scrollDelay);
}, { passive: false });

// --- Gestion du burger menu ---
burgerButton.addEventListener('click', () => {
  sideMenu.classList.toggle('open');
  burgerButton.classList.toggle('open');
});










//le truc de la transition


function rippleTransition(event, index) {
  event.preventDefault();

  const clickX = event.clientX;
  const clickY = event.clientY;

  const rippleCircle = document.querySelector('#rippleOverlay .ripple-circle');
  rippleCircle.style.top = clickY + 'px';
  rippleCircle.style.left = clickX + 'px';

  // 1) Lancer l'expansion
  rippleCircle.classList.add('animate'); // => passe de scale(0) à scale(200)

  // 2) Quand c’est complètement étendu (0.6s), on déclenche le changement de page
  setTimeout(() => {
    currentPage = index;
    updatePage();
    sideMenu.classList.remove('open');
    burgerButton.classList.remove('open'); // si besoin de refermer le burger

    // 3) On attend la fin de la transition de page (0.8s), 
    //    puis on referme le cercle
    setTimeout(() => {
      // Retirer l'expansion
      rippleCircle.classList.remove('animate');
      // Ajouter la classe qui gère la fermeture
      rippleCircle.classList.add('shrink');

      // 4) Après la durée de fermeture (0.4s), on retire .shrink pour réinitialiser
      setTimeout(() => {
        rippleCircle.classList.remove('shrink');
      }, 400);

    }, 800); // correspond à la durée .pages { transition: transform 0.8s }
  }, 600);   // durée du rippleExpand
}


//script pour les fleches quand la vidéo termine
document.addEventListener('DOMContentLoaded', () => {
  const video = document.querySelector('.page0 video');
  const arrow = document.querySelector('.page0 .arrow');

  video.addEventListener('ended', () => {
    arrow.classList.remove('hidden');
  });
});
