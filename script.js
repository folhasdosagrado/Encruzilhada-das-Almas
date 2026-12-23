// EDITE AQUI: DDI + DDD + número, somente dígitos
const WHATSAPP = "551831710667";

// EDITE AQUI: contatos do Victor da Padilha link dos livros e link do Notion (em "estudos") (links completos, com https://)
const VICTOR = { whatsapp: "", instagram: "", livros: "", estudos: "" };
document.querySelectorAll("[data-link]").forEach(a => {
  const url = VICTOR[a.dataset.link];
  if (!url) return;
  a.href = url;
  a.hidden = false;
  const aviso = document.querySelector(`[data-vazio="${["estudos", "livros"].includes(a.dataset.link) ? a.dataset.link : "contatos"}"]`);
  if (aviso) aviso.hidden = true;
});

const raiz = document.documentElement;
raiz.classList.add("js");

document.querySelectorAll(".wa").forEach(a => {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.msg)}`;
  a.target = "_blank";
  a.rel = "noopener";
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
