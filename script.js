// EDITE AQUI: DDI + DDD + número, somente dígitos
const WHATSAPP = "551831710667";

// EDITE AQUI: link do Notion com os estudos (completo, com https://)
const ESTUDOS = "";
const estudos = document.querySelector('[data-link="estudos"]');
if (estudos && ESTUDOS) {
  estudos.href = ESTUDOS;
  estudos.hidden = false;
  document.querySelector('[data-vazio="estudos"]').hidden = true;
}

// EDITE AQUI: livros. capa = arquivo na pasta do site (ex.: "livro1.webp"); link = página de compra.
// Sem link, o livro aparece como "Em breve". Com link, vira "Adquirir".
const LIVROS = [
  { titulo: "O Grimório Verde da Quimbanda", autor: "Victor L. Starck", capa: "livro-grimorio-verde.webp", link: "" },
  { titulo: "O Coração Tem Axé", capa: "livro-coracao-tem-axe.webp", link: "" },
];
const carrossel = document.querySelector(".carrossel");
if (carrossel && !carrossel.children.length) {
  LIVROS.forEach(({ titulo, autor, capa, link }) => {
    const item = document.createElement("article");
    const imagem = document.createElement(capa ? "img" : "div");
    imagem.className = "capa";
    if (capa) { imagem.src = `../${capa}`; imagem.alt = `Capa de ${titulo}`; }
    else imagem.textContent = "Capa em breve";
    const nome = document.createElement("h3");
    nome.textContent = titulo;
    const dados = [];
    if (autor) dados.push(autor);
    dados.push(link ? "Disponível" : "Em breve");
    const descricao = document.createElement("p");
    descricao.className = "livro-dados";
    descricao.textContent = dados.join(" · ");
    const acao = document.createElement(link ? "a" : "span");
    acao.className = link ? "btn cheio" : "btn breve";
    acao.textContent = link ? "Adquirir" : "Em breve";
    if (link) { acao.href = link; acao.target = "_blank"; acao.rel = "noopener noreferrer"; }
    item.append(imagem, nome, descricao, acao);
    carrossel.append(item);
  });
}
const setas = document.querySelector(".setas");
if (carrossel && setas) {
  setas.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) carrossel.scrollBy({ left: b.dataset.passo * 220 });
  });
  const ajustar = () => setas.hidden = carrossel.scrollWidth <= carrossel.clientWidth;
  addEventListener("resize", ajustar);
  ajustar();
}

const raiz = document.documentElement;
raiz.classList.add("js");

document.querySelectorAll(".wa").forEach(a => {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.msg)}`;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});

const botao = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
if (botao && menu) {
  function abrirMenu(abrir) {
    menu.classList.toggle("aberto", abrir);
    botao.setAttribute("aria-expanded", abrir);
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = abrir ? "hidden" : "";
  }
  botao.addEventListener("click", () => abrirMenu(!menu.classList.contains("aberto")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) abrirMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") abrirMenu(false); });
  document.addEventListener("click", e => {
    if (menu.classList.contains("aberto") && !menu.contains(e.target) && !botao.contains(e.target)) {
      abrirMenu(false);
    }
  });
  matchMedia("(min-width:1280px)").addEventListener("change", () => abrirMenu(false));
}

// acordeão: apenas uma pergunta aberta por vez
const perguntas = document.querySelectorAll(".faq details");
perguntas.forEach(d => d.addEventListener("toggle", () => {
  if (d.open) perguntas.forEach(o => { if (o !== d) o.open = false; });
}));
