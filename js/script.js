const PERFIL = {
  nome: "Moroni Prates Medrado",
  foto: "img/foto.jpg",
  github: "https://github.com/MoroniMedrado",
  linkedin: "https://www.linkedin.com/in/morôni-medrado-6450b9347",
  certificados: "https://drive.google.com/drive/folders/1lwBTDYGIqLV6o2jw4uDLS0Tclp-Ps5yg?usp=sharing"
};

const PROJETOS = [
  {
    titulo: "Formulario de inscrição",
    imagem: "img/projeto1.jpg",
    link: "https://github.com/Gernson/Formulario-de-inscri-o"
  },
  {
    titulo: "Operaçao mingau",
    imagem: "img/projeto2.jpg",
    link: "https://github.com/MoroniMedrado/opera-o-mingau.git"
  },
  {
    titulo: "Vitrine de jogos",
    imagem: "img/projeto3.jpg",
    link: "https://github.com/MoroniMedrado/Vitrine-de-jogos.git"
  },
  {
    titulo: "cafeteria grao e cia",
    imagem: "img/projeto4.jpg",
    link: "https://github.com/MoroniMedrado/cafeteria-grao-e-cia.git"
  }
];
function preencherPerfil() {
  const foto = document.getElementById("foto");
  if (foto) foto.src = PERFIL.foto;

  const nome = document.getElementById("nome");
  if (nome) nome.textContent = PERFIL.nome;

  const nomeRodape = document.getElementById("nome-rodape");
  if (nomeRodape) nomeRodape.textContent = PERFIL.nome;

  const github = document.getElementById("link-github");
  if (github) github.href = PERFIL.github;

  const linkedin = document.getElementById("link-linkedin");
  if (linkedin) linkedin.href = PERFIL.linkedin;

  const certificados = document.getElementById("btn-certificados");
  if (certificados) certificados.href = PERFIL.certificados;
}

function criarCardsDeProjetos() {
  const lista = document.getElementById("lista-projetos");
  if (!lista) return;

  PROJETOS.forEach((projeto) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img class="card__img" src="${projeto.imagem}" alt="Imagem do projeto ${projeto.titulo}">
      <a class="card__link" href="${projeto.link}" target="_blank" rel="noopener">Acessar projeto ➜</a>
    `;
    lista.appendChild(card);
  });
}

preencherPerfil();
criarCardsDeProjetos();