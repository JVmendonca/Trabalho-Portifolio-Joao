"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // ===============================
  // Menu responsivo
  // ===============================
  const menuBtn = document.getElementById("menuBtn");
  const menuList = document.getElementById("menuList");

  if (menuBtn && menuList) {
    menuBtn.addEventListener("click", () => {
      const aberto = menuList.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(aberto));
    });

    // Fecha menu ao clicar em um item no mobile
    menuList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuList.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ===============================
  // Tema claro/escuro com localStorage
  // ===============================
  const temaBtn = document.getElementById("temaBtn");
  const temaSalvo = localStorage.getItem("tema");

  if (temaSalvo === "dark") {
    document.body.classList.add("dark");
    if (temaBtn) temaBtn.textContent = "☀️ Tema";
  }

  if (temaBtn) {
    temaBtn.addEventListener("click", () => {
      const escuro = document.body.classList.toggle("dark");
      localStorage.setItem("tema", escuro ? "dark" : "light");
      temaBtn.textContent = escuro ? "☀️ Tema" : "🌙 Tema";
    });
  }

  // ===============================
  // Validação do formulário de contato
  // ===============================
  const form = document.getElementById("formContato");
  const nomeInput = document.getElementById("nome");
  const emailInput = document.getElementById("email");
  const mensagemInput = document.getElementById("mensagem");
  const msg = document.getElementById("msg");

  function mostrarMensagem(texto, tipo) {
    if (!msg) return;
    msg.textContent = texto;
    msg.classList.remove("ok", "erro");
    msg.classList.add(tipo);
  }

  function emailEhValido(email) {
    // Regex simples para formato: usuario@dominio.com
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  if (form && nomeInput && emailInput && mensagemInput) {
    // onsubmit garante um único manipulador
    form.onsubmit = (e) => {
      e.preventDefault();

      const nome = nomeInput.value.trim();
      const email = emailInput.value.trim();
      const mensagem = mensagemInput.value.trim();

      if (!nome || !email || !mensagem) {
        mostrarMensagem("Preencha todos os campos obrigatórios.", "erro");
        return;
      }

      if (!emailEhValido(email)) {
        mostrarMensagem("Informe um e-mail válido (ex.: usuario@dominio.com).", "erro");
        return;
      }

      // Simulação de envio bem-sucedido
      mostrarMensagem("Mensagem enviada com sucesso!", "ok");
      form.reset();
    };
  }
});