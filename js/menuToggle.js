const textoAdicional = [
  "estratégia kriativa",
  "design gráphico",
  "design de produto digital",
  "fotographia a.k.a photografia",
  "curadores de musika",
  "sinalização & wayfinding",
  "identidade visual",
  "bland branding",
  "motion design",
  "arquitetos digitæs",
  "código",
  "guidelines",
  "embalagem",
  "naming",
  "fazedor de imagem",
  "€ qualquer coisa se você for maluco o suficiente",
  "tenta a sorte."
];

function initExtend() {
  const extendLink = document.getElementById('extend');
  const initSpan = document.getElementById('init');
  if (!extendLink || !initSpan) return;

  extendLink.addEventListener('click', (e) => {
    e.preventDefault();

    // evita execução múltipla
    if (initSpan.dataset.expanded === 'true') return;

    // remove o link +38 e o " e" que ficaria antes dele
    let currentHTML = initSpan.innerHTML
      .replace(/<a\b[^>]*>.*?<\/a>/i, '')
      .replace(/\s*e\s*$/i, '')
      .trim();

    // se já termina com vírgula, só espaço; senão adiciona ", "
    const separator = currentHTML && !/,\s*$/.test(currentHTML) ? ', ' : (currentHTML ? ' ' : '');

    initSpan.innerHTML = currentHTML + separator + textoAdicional.join(', ');
    initSpan.dataset.expanded = 'true';
  });
}

const manifestoTexto = "um método de trabalho que mais parece com construção física, mas trazida para o meio digital. para subir as estruturas, é preciso viga, tijolo e concreto. é preciso também deixar o tempo agir, para que as ideias fermentem.";

function initManifesto() {
  const manifestoLink = document.getElementById('manifesto');
  const manifestoSpan = document.getElementById('manifesto-text');
  if (!manifestoLink || !manifestoSpan) return;

  manifestoLink.addEventListener('click', (e) => {
    e.preventDefault();

    // evita execução múltipla
    if (manifestoSpan.dataset.expanded === 'true') return;

    manifestoSpan.textContent = manifestoTexto;
    manifestoSpan.dataset.expanded = 'true';
  });
}

function initTouchHover() {
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  const menuItems = document.querySelectorAll("#menu span");

  if (isTouch) {
    menuItems.forEach(item => {
      item.addEventListener("click", () => {
        menuItems.forEach(i => i.classList.remove("hover"));
        item.classList.add("hover");
      });
    });
  }

  document.addEventListener("click", e => {
    if (!e.target.closest("#menu")) {
      menuItems.forEach(i => i.classList.remove("hover"));
    }
  });
}

export function initMenuToggle() {
  initExtend();
  initManifesto();
  initTouchHover();
}
