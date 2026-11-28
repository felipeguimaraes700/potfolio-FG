// MENU MOBILE

const menuButton = document.querySelector('.container-menu');
const menuMobile = document.querySelector('.links-nav-mobile');
const overlay = document.querySelector('.menu-overlay');

const abrir = document.querySelector('.abrir');
const fechar = document.querySelector('.fechar');

function toggleNav() {

    const isOpen = menuMobile.classList.contains('active');

    if (isOpen) {
        closeNav();
    } else {
        openNav();
    }
}

function openNav() {

    menuMobile.classList.add('active');

    abrir.style.display = 'none';
    fechar.style.display = 'block';

    if (overlay) overlay.classList.add('active');

    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Fechar menu');
    menuMobile.setAttribute('aria-hidden', 'false');
}

function closeNav() {

    menuMobile.classList.remove('active');

    abrir.style.display = 'block';
    fechar.style.display = 'none';

    if (overlay) overlay.classList.remove('active');

    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    menuMobile.setAttribute('aria-hidden', 'true');
}
// Fechar menu com tecla ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeNav();
    }
});

//texto animado home-page
const textos = [
    "Design com propósito",
    "Impacto visual",
    "Autenticidade"
  ];

  let index = 0;
  const textoElement = document.getElementById("texto-animado");

  function trocarTexto() {
    // Apaga
    textoElement.style.opacity = 0;

    setTimeout(() => {
      // Troca o texto e mostra
      textoElement.textContent = textos[index];
      textoElement.style.opacity = 1;

      // Próximo índice
      index = (index + 1) % textos.length;
    }, 500); // Tempo do fade-out
  }

  setInterval(trocarTexto, 3000); // Troca a cada 3s



window.addEventListener("resize", () => {
    if (window.innerWidth > 800) {
        // Fecha o menu mobile e reseta ícones ao redimensionar
        document.querySelector(".links-nav-mobile").style.width = "0%";
        document.querySelector(".abrir").style.display = "none";
        document.querySelector(".fechar").style.display = "none";
    } else {
        document.querySelector(".abrir").style.display = "block";
    }
});

// scroll no nav
window.addEventListener("scroll", function () {
    const nav = document.querySelector("nav");
    if (window.scrollY > 0) {
      nav.classList.add("scroll");
    } else {
      nav.classList.remove("scroll");
    }
  });

  //animações das divs
    AOS.init();