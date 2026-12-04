// Monta a tabela de atualizações da página inicial
const corpo = document.getElementById("lista-atualizacoes");

TUTORIAIS.forEach((t) => {
  const tr = document.createElement("tr");
  tr.className = "linha";
  tr.innerHTML = `
    <td class="font-bold">${t.modulo}</td>
    <td class="tipo hidden sm:table-cell">${t.tipo}</td>
    <td>${t.titulo}<div class="tipo sm:hidden">${t.tipo}</div></td>
    <td class="seta">→</td>`;
  tr.addEventListener("click", () => (location.href = `tutorial.html?id=${t.id}`));
  corpo.appendChild(tr);
});
