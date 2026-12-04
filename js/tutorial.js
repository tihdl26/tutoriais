// Controla os slides do tutorial (passos + tela de conclusão)
const id = new URLSearchParams(location.search).get("id");
const tutorial = TUTORIAIS.find((t) => t.id === id);

const palco = document.getElementById("palco");
const progresso = document.getElementById("progresso");

if (!tutorial) {
  palco.innerHTML = `<div class="p-10 text-center">Tutorial não encontrado. <a class="link" href="index.html">Voltar</a></div>`;
} else {
  document.title = `${tutorial.titulo} | Tutoriais`;
  const total = tutorial.passos.length;
  let atual = 0; // 0..total-1 = passos | total = tela de conclusão

  function desenharProgresso() {
    progresso.innerHTML = "";
    for (let i = 0; i < total; i++) {
      if (i > 0) {
        const linha = document.createElement("div");
        linha.className = "linha" + (i <= atual ? " ativo" : "");
        progresso.appendChild(linha);
      }
      const b = document.createElement("button");
      b.textContent = i + 1;
      b.className = i <= atual ? "ativo" : "";
      b.onclick = () => ir(i);
      progresso.appendChild(b);
    }
  }

  function desenharPasso(p) {
    const imgs = (p.imagens || [])
      .map((src) => `<div class="img-wrap" data-zoom="${src}"><img src="${src}" alt="${p.titulo}"><span class="dica-zoom">🔍 ampliar</span></div>`)
      .join("");
    const imgObs = p.obsImagem
      ? `<div class="img-wrap pequena" data-zoom="${p.obsImagem}"><img src="${p.obsImagem}" alt="Observação"></div>`
      : "";
    const obs = p.obs ? `<div class="obs">${p.obs}</div>` : "";
    palco.innerHTML = `
      <div class="caixa-amarela slide">
        <div class="slide-imagens">${imgs}${imgObs}</div>
        <div class="texto-card bg-base-100 text-base-content">
          <div class="texto-scroll">
            <h2>${p.titulo}</h2>
            <p>${p.texto}</p>
            ${obs}
          </div>
          <div class="dica-rolagem"><span>↓ role para ver mais</span></div>
        </div>
        <div class="navegacao">
          <button class="btn-seta" id="anterior" ${atual === 0 ? "hidden" : ""} aria-label="Anterior">←</button>
          <button class="btn-seta" id="proximo" aria-label="Próximo">→</button>
        </div>
      </div>`;
    document.getElementById("anterior").onclick = () => ir(atual - 1);
    document.getElementById("proximo").onclick = () => ir(atual + 1);
    palco.querySelectorAll("[data-zoom]").forEach((el) => (el.onclick = () => ampliar(el.dataset.zoom)));
    prepararDicaRolagem();
  }

  // Mostra o aviso "role para ver mais" só se o texto não couber no cartão
  function prepararDicaRolagem() {
    const area = palco.querySelector(".texto-scroll");
    const dica = palco.querySelector(".dica-rolagem");
    const checar = () => dica.classList.toggle("visivel", area.scrollHeight > area.clientHeight + 4 && area.scrollTop + area.clientHeight < area.scrollHeight - 8);
    area.addEventListener("scroll", checar);
    window.onresize = checar;
    setTimeout(checar, 50);
  }

  // Clique na imagem = abre ampliada; clique ou Esc fecha
  function ampliar(src) {
    const z = document.createElement("div");
    z.className = "zoom";
    z.innerHTML = `<img src="${src}" alt="Imagem ampliada">`;
    const fechar = () => { z.remove(); document.removeEventListener("keydown", tecla); };
    const tecla = (e) => e.key === "Escape" && fechar();
    z.onclick = fechar;
    document.addEventListener("keydown", tecla);
    document.body.appendChild(z);
  }

  function desenharConclusao() {
    palco.innerHTML = `
      <div class="caixa-amarela concluido">
        <div class="circulo">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="butt"><path d="M4 12.5l5.5 5.5L20 7"/></svg>
        </div>
        <h2>Tutorial completado!</h2>
        <a href="index.html" class="btn btn-sm bg-white text-black border-0 hover:bg-base-200">Voltar ao início</a>
      </div>`;
  }

  function ir(n) {
    atual = Math.max(0, Math.min(total, n));
    // Na conclusão, todos os círculos ficam amarelos
    if (atual === total) {
      desenharConclusao();
      const guarda = atual; atual = total - 1;
      desenharProgresso();
      atual = guarda;
    } else {
      desenharPasso(tutorial.passos[atual]);
      desenharProgresso();
    }
  }

  ir(0);
}
