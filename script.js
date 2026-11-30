/* DADOS DO CARDÁPIO */
const MENU = {
  lanches: {
    titulo: "Lanches",
    icon: "fa-burger",
    sub: "Conheça todos os nossos lanches e ingredientes.",

    adicionais: [
      { nome: "Frango", icon: "fa-drumstick-bite" },
      { nome: "Ovo", icon: "fa-egg" },
      { nome: "Bacon", icon: "fa-bacon" },
      { nome: "Hambúrguer Extra", icon: "fa-burger" },
      { nome: "Salsicha Extra", icon: "fa-hotdog" },
    ],

    subcategorias: {
      hamburgueres: {
        titulo: "Hambúrgueres",
        itens: [
          [
            "X-Salada",
            "Hambúrguer caseiro, queijo, alface, vinagrete, batata palha e molhos",
            "Assets/Lanches/X_salada.webp",
          ],
          [
            "X-Bacon",
            "Hambúrguer caseiro, queijo, alface, vinagrete, batata palha, bacon e molhos",
            "Assets/Lanches/X_bacon.webp",
          ],
          [
            "X-Bacon Seladinho",
            "Hambúrguer caseiro, queijo, alface, vinagrete, batata palha, bacon, molhos e selado no catupiry",
            "Assets/Lanches/X_bacon_selado.webp",
          ],
          [
            "X-Calabresa",
            "Hambúrguer caseiro, queijo, alface, vinagrete, batata palha, bacon, molhos e calabresa",
            "Assets/Lanches/X_calabresa.webp",
          ],
          [
            "X-Portuga`s",
            "Hambúrguer caseiro, queijo, alface, vinagrete, batata palha, bacon, molhos, frango desfiado, ovo e calabresa",
            "Assets/Lanches/X_portuga_s.webp",
          ],
        ],
      },

      hotdogs: {
        titulo: "Hot Dogs",
        itens: [
          [
            "Dog Simples",
            "Molhos, salsicha, vinagrete e batata palha",
            "Assets/Lanches/Hot-Dogs/Dog_simples.webp",
          ],
          [
            "Dog Catupiry",
            "Molhos, salsicha, vinagrete, batata palha e catupiry selado",
            "Assets/Lanches/Hot-Dogs/Dog_catupiry.webp",
          ],
          [
            "Dog Bacon Catupiry",
            "Molhos, salsicha, vinagrete, batata palha, bacon e catupiry selado",
            "Assets/Lanches/Hot-Dogs/Dog_bacon.webp",
          ],
        ],
      },
    },
  },

  pasteis: {
    titulo: "Pastéis",
    icon: "fa-cookie-bite",
    sub: "Conheça todos os nossos pastéis e recheios.",
    itens: [
      [
        "Pastel de Carne",
        "Massa crocante recheada com carne moída temperada",
        "Assets/Pasteis/Pastel_carne.webp",
      ],
      [
        "Pastel de Pizza",
        "Massa crocante recheada com queijo, presunto, tomate e orégano",
        "Assets/Pasteis/Pastel_pizza.webp",
      ],
      [
        "Pastel de Queijo",
        "Massa crocante recheada com queijo derretido",
        "Assets/Pasteis/Pastel_queijo.webp",
      ],
      [
        "Pastel de Frango Catupiry",
        "Massa crocante recheada com frango e catupiry",
        "Assets/Pasteis/Pastel_frango_catupiry.webp",
      ],
      [
        "Pastel de Calabresa",
        "Massa crocante recheada com calabresa fatiada",
        "Assets/Pasteis/Pastel_calabresa.webp",
      ],
    ],
  },

  churros: {
    titulo: "Churros",
    icon: "fa-candy-cane",
    sub: "Conheça nossos churros e coberturas.",

    acompanhamentos: [
      { nome: "Granulado", icon: "fa-candy-cane" },
      { nome: "Amendoim", icon: "fa-leaf" },
      { nome: "Coco Ralado", icon: "fa-cloud" },
      { nome: "Chocoball", icon: "fa-circle" },
      { nome: "Confetes Coloridos", icon: "fa-wand-magic-sparkles" },
    ],

    itens: [
      [
        "Churros de Doce de Leite",
        "Churros crocante, recheado com doce de leite",
        "Assets/Churros/Churros_doce_de_leite.webp",
      ],
      [
        "Churros de Chocolate",
        "Churros crocante, recheado com chocolate",
        "Assets/Churros/Churros_chocolate.webp",
      ],
      [
        "Churros de Nutella",
        "Churros crocante, recheado com nutella",
        "Assets/Churros/Churros_nutella.webp",
      ],
    ],
  },

  bebidas: {
    titulo: "Bebidas",
    icon: "fa-glass-water",
    sub: "Confira nossas bebidas!",

    subcategorias: {
      refrigerantes: {
        titulo: "Refrigerantes",
        itens: [
          [
            "Coca-Cola Lata", 
            "Refrigerante em lata",
            "Assets/Bebidas/Lata_Coca_Cola.webp",
          ],
          [
            "Coca-Cola 2 Litros", 
            "Refrigerante de 2 litros",
            "Assets/Bebidas/Coca_cola_2_litros.webp",
          ],
          [
            "Guaraná Antarctica Lata", 
            "Refrigerante em lata",
            "Assets/Bebidas/Guarana_lata.webp",
          ],
          [
            "Xereta 2 Litros", 
            "Sabores: Maçã, Uva, Guaraná e Abacaxi",
            "Assets/Bebidas/Xereta_2_litros.webp",
          ],
        ],
      },

      aguas: {
        titulo: "Águas",
        itens: [
          [
            "Água sem gás", 
            "Garrafa de 500 ml",
            "Assets/Bebidas/Agua_sem_gas.webpg",
          ],
          [
            "Água com gás", 
            "Garrafa de 500 ml",
            "Assets/Bebidas/Agua_com_gas.webp",

          ],
        ],
      },
    },
  },
};

/* ELEMENTOS DO MODAL */
const modal = document.getElementById("modal");
const tabsEl = document.getElementById("tabs");
const subtabsEl = document.getElementById("subtabs");
const listEl = document.getElementById("modalList");
const titleEl = document.getElementById("modalTitle");
const subEl = document.getElementById("modalSub");
const iconEl = document.getElementById("modalIcon");

const extrasEl = document.getElementById("extrasList");
const modalExtras = document.getElementById("modalExtras");
const extrasTitle = document.getElementById("extrasTitle");
const extrasSub = document.getElementById("extrasSub");
const contentEl = document.querySelector(".modal__content");

let lastFocus = null;

/* RENDERIZAÇÃO DO CARDÁPIO */
function renderTabs(active) {
  tabsEl.innerHTML = Object.entries(MENU)
    .map(
      ([key, c]) =>
        `<button class="tab ${key === active ? "active" : ""}" data-cat="${key}">
          <i class="fa-solid ${c.icon}"></i> ${c.titulo}
        </button>`,
    )
    .join("");
}

function renderSubtabs(categoria, ativa) {
  const subcategorias = MENU[categoria].subcategorias;

  subtabsEl.innerHTML = Object.entries(subcategorias)
    .map(
      ([key, c]) =>
        `<button class="subtab ${key === ativa ? "active" : ""}" data-subcat="${key}">
          ${c.titulo}
        </button>`,
    )
    .join("");

  subtabsEl.hidden = false;
}

function renderItems(itens) {
  if (!itens.length) {
    listEl.innerHTML =
      '<p class="empty-menu">Em breve, novidades por aqui!</p>';
    return;
  }

  listEl.innerHTML = itens
    .map(
      ([nome, desc, img]) =>
        `<article class="item ${img ? "" : "item--no-image"}">
          ${
            img
              ? `<img src="${img}" alt="${nome}" loading="lazy"
            onerror="this.style.visibility='hidden'">`
              : ""
          }
          <div>
            <h3>${nome}</h3>
            <p>${desc}</p>
          </div>
        </article>`,
    )
    .join("");
}

function renderExtras(itens, titulo, descricao) {
  extrasTitle.textContent = titulo;
  extrasSub.textContent = descricao;

  extrasEl.innerHTML = itens
    .map(
      (item) =>
        `<div class="extra-item">
          <i class="fa-solid ${item.icon}" aria-hidden="true"></i>
          <span>${item.nome}</span>
        </div>`,
    )
    .join("");

  modalExtras.hidden = false;
}

function renderSubcategory(subcat, categoria = "lanches") {
  const dados = MENU[categoria].subcategorias[subcat];

  renderSubtabs(categoria, subcat);
  renderItems(dados.itens);

  if (categoria === "lanches") {
    renderExtras(
      MENU.lanches.adicionais,
      "Acréscimos",
      "Deixe seu lanche ainda mais completo!",
    );
  } else {
    modalExtras.hidden = true;
  }

  contentEl.scrollTop = 0;
}

function renderCategory(cat) {
  const c = MENU[cat];
  if (!c) return;

  titleEl.innerHTML = `Cardápio – <em>${c.titulo}</em>`;
  subEl.textContent = c.sub;
  iconEl.className = `modal__icon fa-solid ${c.icon}`;

  renderTabs(cat);

  if (cat === "lanches") {
    renderSubcategory("hamburgueres", "lanches");
  } else if (cat === "bebidas") {
    renderSubcategory("refrigerantes", "bebidas");
  } else if (cat === "churros") {
    subtabsEl.hidden = true;

    renderItems(c.itens);

    renderExtras(
      c.acompanhamentos,
      "Acompanhamentos",
      "Deixe seus churros ainda mais deliciosos!",
    );

    contentEl.scrollTop = 0;
  } else {
    subtabsEl.hidden = true;
    modalExtras.hidden = true;

    renderItems(c.itens);

    contentEl.scrollTop = 0;
  }
}

/* CONTROLE DO MODAL */
function openModal(cat) {
  lastFocus = document.activeElement;

  renderCategory(cat);

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  document.getElementById("modalClose").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lastFocus) lastFocus.focus();
}

/* EVENTOS */
document
  .querySelectorAll(".card")
  .forEach((card) =>
    card.addEventListener("click", () => openModal(card.dataset.cat)),
  );

tabsEl.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");

  if (tab) {
    renderCategory(tab.dataset.cat);
  }
});

subtabsEl.addEventListener("click", (e) => {
  const tab = e.target.closest(".subtab");

  if (tab) {
    const categoriaAtual = MENU.bebidas.subcategorias[tab.dataset.subcat]
      ? "bebidas"
      : "lanches";

    renderSubcategory(tab.dataset.subcat, categoriaAtual);
  }
});

document.getElementById("modalClose").addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;

  if (e.key === "Escape") {
    closeModal();
    return;
  }

  if (e.key === "Tab") {
    const focusable = modal.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* MENU MOBILE */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");

  burger.setAttribute("aria-expanded", open);

  burger.querySelector("i").className = open
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
});

nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.querySelector("i").className = "fa-solid fa-bars";
  }),
);

/* LINK ATIVO CONFORME A SEÇÃO VISÍVEL */
const links = [...nav.querySelectorAll("a")];

const sections = links.map((a) =>
  document.querySelector(a.getAttribute("href")),
);

function updateActiveLink() {
  const scrollPosition = window.scrollY + 150;

  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 5;

  let currentSection = sections[0];

  if (atBottom) {
    currentSection = sections[sections.length - 1];
  } else {
    sections.forEach((section) => {
      if (section && section.offsetTop <= scrollPosition) {
        currentSection = section;
      }
    });
  }

  links.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection.id}`,
    );
  });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();

/* ANIMAÇÕES AO ROLAR A PÁGINA */
const elementos = document.querySelectorAll(
  ".title, .card, .sobre__content, .sobre__gallery, .localizacao__layout",
);

elementos.forEach((elemento) => {
  elemento.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

elementos.forEach((elemento) => {
  observer.observe(elemento);
});
