// 1. Menu Mobile
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-link");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// 2. Bloquear números e caracteres especiais no campo "Seu nome"
const inputNome = document.getElementById("nome");

inputNome.addEventListener("input", function () {
  // Permite apenas letras (com acentos) e espaços
  this.value = this.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");
});

// 3. Formulário de Pré-Qualificação para WhatsApp
const form = document.getElementById("whatsapp-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const numeroWhatsApp = "558287131633";

  const nome = inputNome.value.trim();
  const negocio = document.getElementById("negocio").value.trim();
  const verba = document.getElementById("verba").value;
  const objetivo = document.getElementById("objetivo").value;

  if (nome.length < 2) {
    alert("Por favor, digite um nome válido.");
    inputNome.focus();
    return;
  }

  const mensagem =
    `Olá, Van! Vim pelo site da Autentik Ads e gostaria de um diagnóstico.%0A%0A` +
    `*Nome:* ${encodeURIComponent(nome)}%0A` +
    `*Empresa/Segmento:* ${encodeURIComponent(negocio)}%0A` +
    `*Verba mensal:* ${encodeURIComponent(verba)}%0A` +
    `*Objetivo:* ${encodeURIComponent(objetivo)}`;

  const url = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;
  window.open(url, "_blank");
});