// Monta as listas a partir do data.js e cuida dos filtros, da busca e do menu no celular

const POR_PAGINA = 12;

const filtros = {
  editoria: "tudo",
  tipo: "tudo",
  busca: "",
  limite: POR_PAGINA,
};

const tipos = {
  texto: "Texto",
  video: "Vídeo",
  audio: "Áudio",
};

// ícone de cada veículo (procura no nome e, se não achar, no link)
const logos = [
  ["valor", "valor"],
  ["globoplay", "globoplay"],
  ["estad", "estadao"],
  ["tododia", "tododia"],
  ["todo dia", "tododia"],
  ["persona", "persona"],
  ["formula", "f1"],
  ["f1", "f1"],
  ["viva", "viva"],
  ["medium", "medium"],
  ["instagram", "instagram"],
  ["informacao em ciencia", "ibict"],
  ["ibict", "ibict"],
  ["rncd", "rncd"],
  ["sbtvd", "sbtvd"],
  ["ufop", "ufop"],
  ["unesp", "unesp"],
];

function semAcento(texto) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function escapar(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function logoDoVeiculo(veiculo, link = "") {
  const nome = semAcento(veiculo);
  let achado = logos.find(([termo]) => nome.includes(termo));
  if (!achado) achado = logos.find(([termo]) => link.includes(termo.replace(" ", "")));

  if (achado) {
    return `<img class="logo" src="assets/img/veiculos/${achado[1]}.png" alt="" width="64" height="64" loading="lazy">`;
  }

  // sem ícone: usa as iniciais
  const iniciais = veiculo
    .split(" ")
    .filter((p) => /^[A-ZÀ-Ú]/.test(p))
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  return `<span class="logo mono" aria-hidden="true">${iniciais}</span>`;
}

// imagem do trabalho; se o arquivo faltar, usa o ícone do veículo no lugar
function imagemDoTrabalho(t) {
  return `<img class="tint" src="assets/img/${t.img}" alt="" loading="lazy" onerror="this.onerror=null;this.classList.add('sem-foto');this.src='assets/img/veiculos/${(logos.find(([termo]) => semAcento(t.v).includes(termo)) || ["", "valor"])[1]}.png'">`;
}

function textoDoTrabalho(t) {
  return semAcento(`${t.t} ${t.v} ${t.desc || ""} ${t.u}`);
}

function trabalhosFiltrados() {
  const busca = semAcento(filtros.busca.trim());

  return TRABALHOS.filter((t) => {
    if (filtros.editoria !== "tudo" && t.ed !== filtros.editoria) return false;
    if (filtros.tipo !== "tudo" && t.tipo !== filtros.tipo) return false;
    if (busca && !textoDoTrabalho(t).includes(busca)) return false;
    return true;
  });
}

// ---------- Trabalhos ----------

const playIcon = `<span class="play" aria-hidden="true">
  <svg width="14" height="16" viewBox="0 0 16 18"><path d="M1 1l14 8-14 8z" fill="#1B1730"/></svg>
</span>`;

function cardHTML(t, grande) {
  const meta = [t.d, tipos[t.tipo]].filter(Boolean).join(" · ");

  return `
    <a href="${escapar(t.u)}" target="_blank" rel="noopener" class="card ${grande ? "feat" : ""}" style="--g: var(--g-${t.ed})">
      <div class="media">
        ${imagemDoTrabalho(t)}
        <span class="tag">${EDITORIAS[t.ed]}</span>
        <span class="out">${logoDoVeiculo(t.v, t.u)}${escapar(t.v)}</span>
        ${t.tipo !== "texto" ? playIcon : ""}
      </div>
      <p class="meta">${meta}</p>
      <h3>${escapar(t.t)}</h3>
      ${grande && t.desc ? `<p class="desc">${escapar(t.desc)}</p>` : ""}
    </a>`;
}

function linhaHTML(t) {
  return `
    <a href="${escapar(t.u)}" target="_blank" rel="noopener" class="row" style="--g: var(--g-${t.ed})">
      <span class="th">${imagemDoTrabalho(t)}</span>
      <span class="d">${t.d || "—"}</span>
      <span class="t">${escapar(t.t)}</span>
      <span class="v">${logoDoVeiculo(t.v, t.u)}${escapar(t.v)}</span>
      <span class="ed"><i></i>${EDITORIAS[t.ed]}</span>
    </a>`;
}

// grade de 4 trabalhos na abertura: os 4 primeiros do data.js (pra trocar, mude a ordem lá)
const destaques = TRABALHOS.slice(0, 4);
document.getElementById("cards").innerHTML = destaques.map((t) => cardHTML(t, false)).join("");

function mostrarTrabalhos() {
  const lista = trabalhosFiltrados();

  // sem filtro, as duas matérias da abertura não se repetem na lista
  const semFiltro = filtros.editoria === "tudo" && filtros.tipo === "tudo" && !filtros.busca.trim();
  const resto = semFiltro ? lista.filter((t) => !destaques.includes(t)) : lista;

  const listaEl = document.getElementById("lista");
  if (lista.length === 0) {
    listaEl.innerHTML = `<p class="empty">Nenhum trabalho encontrado.</p>`;
  } else {
    listaEl.innerHTML = resto.slice(0, filtros.limite).map(linhaHTML).join("");
  }

  document.getElementById("mais").hidden = resto.length <= filtros.limite;
  document.getElementById("total").textContent = lista.length === 1 ? "1 trabalho" : `${lista.length} trabalhos`;
}

// desliza o marcador até o botão ativo (sublinhado nas editorias, fundo no formato)
function moverIndicador(container) {
  const ativo = container.querySelector('[aria-pressed="true"]');
  const ind = container.parentElement.querySelector(".ind");
  if (!ativo || !ind) return;
  ind.style.width = `${ativo.offsetWidth}px`;
  ind.style.transform = `translateX(${ativo.offsetLeft}px)`;
}

// esmaece a borda da linha de editorias quando tem mais coisa pra rolar
function marcarBordas(el) {
  el.classList.toggle("tem-esq", el.scrollLeft > 4);
  el.classList.toggle("tem-dir", el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
}

// troca o conteúdo com um fade curto em vez de pular
const palco = [document.getElementById("lista")];
let trocaTimer;
function trocar() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return mostrarTrabalhos();
  palco.forEach((el) => el.classList.add("saindo"));
  clearTimeout(trocaTimer);
  trocaTimer = setTimeout(() => {
    mostrarTrabalhos();
    requestAnimationFrame(() => palco.forEach((el) => el.classList.remove("saindo")));
  }, 170);
}

function criarBotoes(container, opcoes, chave) {
  container.innerHTML = opcoes
    .map(({ valor, nome, total }) => {
      const ativo = filtros[chave] === valor;
      const cor = valor === "tudo" ? "neutro" : valor;
      return `<button type="button" class="tab" data-valor="${valor}" aria-pressed="${ativo}" style="--g: var(--g-${cor})"><span class="dot"></span>${nome}<span class="n">${total}</span></button>`;
    })
    .join("");

  container.addEventListener("click", (e) => {
    const botao = e.target.closest(".tab");
    if (!botao || botao.getAttribute("aria-pressed") === "true") return;

    filtros[chave] = botao.dataset.valor;
    filtros.limite = POR_PAGINA;
    container.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-pressed", b === botao));
    moverIndicador(container);
    botao.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    trocar();
  });
}

const opcoesEditoria = [{ valor: "tudo", nome: "Tudo", total: TRABALHOS.length }];
for (const [chave, nome] of Object.entries(EDITORIAS)) {
  const total = TRABALHOS.filter((t) => t.ed === chave).length;
  if (total) opcoesEditoria.push({ valor: chave, nome, total });
}

const opcoesTipo = [{ valor: "tudo", nome: "Todos", total: TRABALHOS.length }];
for (const [chave, nome] of Object.entries(tipos)) {
  const total = TRABALHOS.filter((t) => t.tipo === chave).length;
  opcoesTipo.push({ valor: chave, nome, total });
}

criarBotoes(document.getElementById("tabs-ed"), opcoesEditoria, "editoria");
criarBotoes(document.getElementById("tabs-tipo"), opcoesTipo, "tipo");

// posiciona os marcadores ao abrir, quando a fonte carrega e quando a tela muda de tamanho
const edScroll = document.getElementById("ed-scroll");
function posicionarMarcadores() {
  moverIndicador(document.getElementById("tabs-ed"));
  moverIndicador(document.getElementById("tabs-tipo"));
  marcarBordas(edScroll);
}
posicionarMarcadores();
document.fonts?.ready.then(posicionarMarcadores);
addEventListener("resize", posicionarMarcadores);
edScroll.addEventListener("scroll", () => marcarBordas(edScroll), { passive: true });

const campoBusca = document.getElementById("busca");
campoBusca.addEventListener("input", () => {
  filtros.busca = campoBusca.value;
  filtros.limite = POR_PAGINA;
  mostrarTrabalhos();
});

document.getElementById("mais").addEventListener("click", () => {
  filtros.limite += POR_PAGINA;
  mostrarTrabalhos();
});

mostrarTrabalhos();

// ---------- Publicado em ----------

const veiculosEl = document.getElementById("veiculos");

veiculosEl.innerHTML = VEICULOS.map((v) => {
  const total = TRABALHOS.filter((t) => textoDoTrabalho(t).includes(semAcento(v.q))).length;
  return `
    <button type="button" class="outlet" data-busca="${escapar(v.q)}">
      <img src="assets/img/veiculos/${v.logo}.png" alt="" width="64" height="64">
      <span><b>${escapar(v.n)}</b><small>${total} ${total === 1 ? "trabalho" : "trabalhos"}</small></span>
    </button>`;
}).join("");

// clicar num veículo filtra a lista de trabalhos por ele
veiculosEl.addEventListener("click", (e) => {
  const botao = e.target.closest(".outlet");
  if (!botao) return;

  campoBusca.value = botao.dataset.busca;
  filtros.busca = botao.dataset.busca;
  filtros.limite = POR_PAGINA;
  mostrarTrabalhos();
  document.getElementById("trabalhos").scrollIntoView({ behavior: "smooth" });
});

// ---------- Imprensa ----------

document.getElementById("imprensa-lista").innerHTML = IMPRENSA.map(
  (item) => `
    <a href="${escapar(item.u)}" target="_blank" rel="noopener">
      <span class="th"><img class="tint" src="assets/img/${item.img}" alt="" loading="lazy"></span>
      <span>
        <span class="v">${logoDoVeiculo(item.v, item.u)}${escapar(item.v)}${item.d ? " · " + item.d : ""}</span>
        <h3>${escapar(item.t)}</h3>
        <p>${escapar(item.desc)}</p>
      </span>
    </a>`
).join("");

// ---------- Menu no celular ----------

const menu = document.getElementById("menu");
const abrirMenu = document.getElementById("abrir-menu");

function toggleMenu(aberto) {
  menu.classList.toggle("open", aberto);
  abrirMenu.setAttribute("aria-expanded", aberto);
  document.body.style.overflow = aberto ? "hidden" : "";
}

abrirMenu.addEventListener("click", () => toggleMenu(true));

menu.addEventListener("click", (e) => {
  if (e.target.closest("a, .close")) toggleMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});

// ---------- Copiar e-mail ----------

const botaoCopiar = document.getElementById("copiar-email");

botaoCopiar.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("nathaliatetznerjor@gmail.com");
    botaoCopiar.textContent = "Copiado!";
  } catch {
    botaoCopiar.textContent = "Não deu pra copiar";
  }
  setTimeout(() => (botaoCopiar.textContent = "Copiar"), 2000);
});

// ---------- Barra do topo ----------

const barra = document.querySelector(".top");

// fundo branco assim que a página rola um pouco; o nome "Nathalia T." fica sempre visível
function atualizarBarra() {
  barra.classList.toggle("fundo", window.scrollY > 20);
}
window.addEventListener("scroll", atualizarBarra, { passive: true });
atualizarBarra();
