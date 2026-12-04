// Botão de tema claro/escuro (compartilhado pelas duas páginas)
(function () {
  const raiz = document.documentElement;
  let tema = "light";
  try { tema = localStorage.getItem("tema") || "light"; } catch (e) {}
  raiz.setAttribute("data-theme", tema);

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn-tema");
    const atualizar = () => (btn.textContent = raiz.getAttribute("data-theme") === "dark" ? "☾" : "☀");
    atualizar();
    btn.addEventListener("click", () => {
      const novo = raiz.getAttribute("data-theme") === "dark" ? "light" : "dark";
      raiz.setAttribute("data-theme", novo);
      try { localStorage.setItem("tema", novo); } catch (e) {}
      atualizar();
    });
  });
})();
