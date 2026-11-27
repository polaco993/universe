const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const categoryContent = {
  music: {
    eyebrow: "ENTRETENIMENTO / 01",
    title: "Músicas",
    intro: "Música é uma mistura de fases, sentimentos e estilos. Minha seleção passeia por diferentes sonoridades.",
    blocks: [
      ["Categorias que curto", ["Love songs", "Rap", "Vibes", "Brasileiras", "Pagode", "Sofrência"]],
      ["Artistas favoritos", ["Michael Jackson", "2ZDiniz", "Baco Exu do Blues", "BK'", "Racionais MC's", "Guns N' Roses", "Ozzy Osbourne"]],
      ["Músicas do momento", ["Cartier Santos Dumont", "Me Desculpa Jay-Z", "Tempo Perdido", "Eu Sou Blindado", "Creep", "Black", "Beatriz", "Planos", "Cachimbo da Paz", "Bloco dos Apaixonados", "Tardes Que Nunca Acabam", "Sinceramente"]]
    ]
  },
  cinema: {
    eyebrow: "ENTRETENIMENTO / 02",
    title: "Filmes & séries",
    intro: "Gosto de histórias que criam universos, despertam curiosidade e ficam na memória. Também tenho espaço para grandes clássicos e produções atuais.",
    blocks: [
      ["Filmes e franquias", ["Star Wars", "Velozes e Furiosos", "Círculo de Fogo", "Jogador Número 1", "Vingadores", "Homem de Ferro", "Homem-Aranha", "Homem-Aranha no Aranhaverso", "Ainda Estou Aqui", "IT: A Coisa", "A Princesa e o Sapo"]],
      ["Séries", ["Stranger Things", "The Blacklist"]],
      ["Também curto", ["Grandes clássicos do cinema", "Produções atuais", "Animações e histórias de diferentes estilos"]]
    ]
  },
  anime: {
    eyebrow: "ENTRETENIMENTO / 03 · DESTAQUE",
    title: "Animes",
    intro: "Anime é uma das minhas principais características. Gosto de obras com universos marcantes, personagens complexos e histórias que mexem com a gente.",
    blocks: [
      ["O anime que mais me marcou", ["Cyberpunk: Edgerunners"]],
      ["Minha lista", ["Naruto", "Demon Slayer", "Attack on Titan", "Vinland Saga", "Jujutsu Kaisen", "A Voz do Silêncio", "Cavaleiros do Zodíaco", "Beyblade Burst", "Violet Evergarden"]]
    ]
  },
  games: {
    eyebrow: "ENTRETENIMENTO / 04",
    title: "Jogos",
    intro: "Uma seleção direta de jogos que fazem parte dos meus gostos e momentos de diversão.",
    blocks: [["Jogos", ["Free Fire", "Brawl Stars", "Roblox", "Magic Rampage", "Subway Surfers"]]]
  },
  drawings: { eyebrow: "ENTRETENIMENTO / 05", title: "Desenhos", intro: "Animações, personagens e histórias que também fazem parte do meu repertório.", blocks: [["Categoria", ["Espaço reservado para adicionar meus desenhos e animações favoritos."]]] },
  faith: { eyebrow: "INTERESSES / 06", title: "Cristão", intro: "Uma área dedicada à fé, aos valores e aos princípios que fazem parte da minha vida.", blocks: [["Essência", ["Fé", "Valores", "Reflexões"]]] },
  facts: { eyebrow: "INTERESSES / 07", title: "Curiosidades", intro: "Um espaço para descobertas, fatos interessantes e assuntos que despertam minha curiosidade.", blocks: [["Em breve", ["Novas curiosidades para compartilhar."]]] },
  conditions: { eyebrow: "INTERESSES / 08", title: "Condições", intro: "Categoria reservada para completar com o significado e os conteúdos que quero apresentar.", blocks: [["A definir", ["Conteúdo ainda não especificado."]]] },
  tech: { eyebrow: "CRIAÇÃO / 09", title: "Tecnologias", intro: "Tenho interesse pelo universo da tecnologia, programação e inovação. É uma área na qual quero continuar aprendendo e evoluindo.", blocks: [["Áreas de interesse", ["Programação", "Desenvolvimento web", "Inteligência artificial", "Inovação e tecnologia"]]] },
  cura: { eyebrow: "CRIAÇÃO / 10", title: "CuraConnect", intro: "Um projeto de comunicação em saúde que busca aproximar equipe médica e familiares de pacientes internados por meio de informações organizadas, claras e acessíveis.", blocks: [["Propósito", ["Humanizar a comunicação hospitalar", "Organizar atualizações relevantes", "Apoiar a tradução de linguagem técnica com inteligência artificial", "Respeitar permissões e privacidade"]], ["Identidade", ["CURACONNECT — Fazendo a diferença com pequenos detalhes.", "ODS 3 — Saúde e Bem-Estar"]]] },
  future: { eyebrow: "PESSOAL / 11", title: "Futuro", intro: "Não tenho tudo definido, mas sei algumas coisas que quero construir ao longo da minha trajetória.", blocks: [["Meus objetivos", ["Construir uma família", "Alcançar estabilidade financeira", "Desenvolver uma carreira em Tecnologia da Informação", "Evoluir como profissional e empreendedor"]]] }
};

const backdrop = $("#modalBackdrop");
const modalTitle = $("#modalTitle");
const modalEyebrow = $("#modalEyebrow");
const modalContent = $("#modalContent");

function openModal(key) {
  const item = categoryContent[key];
  if (!item) return;
  modalEyebrow.textContent = item.eyebrow;
  modalTitle.textContent = item.title;
  modalContent.innerHTML = `<p>${item.intro}</p>` + item.blocks.map(([heading, entries]) =>
    `<h3>${heading}</h3><div class="modal-list">${entries.map(entry => `<div>${entry}</div>`).join("")}</div>`
  ).join("");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $("#modalClose").focus();
}
function closeModal() {
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
$$(".category-card").forEach(card => card.addEventListener("click", () => openModal(card.dataset.category)));
$$("[data-open='cura']").forEach(button => button.addEventListener("click", () => openModal("cura")));
$("#modalClose").addEventListener("click", closeModal);
backdrop.addEventListener("click", event => { if (event.target === backdrop) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

$$(".filter-chip").forEach(chip => chip.addEventListener("click", () => {
  $$(".filter-chip").forEach(item => item.classList.remove("active"));
  chip.classList.add("active");
  const filter = chip.dataset.filter;
  $$(".category-card").forEach(card => {
    const show = filter === "todos" || card.dataset.group === filter;
    card.classList.toggle("filtered-out", !show);
  });
}));

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  $("#themeToggle").textContent = light ? "☾" : "☼";
  localStorage.setItem("myUniverseTheme", light ? "light" : "dark");
});
if (localStorage.getItem("myUniverseTheme") === "light") {
  document.body.classList.add("light");
  $("#themeToggle").textContent = "☾";
}

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
$$(".nav-links a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach(element => revealObserver.observe(element));

const progress = $("#scrollProgress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
}, { passive: true });

const toast = $("#toast");
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2200);
}
