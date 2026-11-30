const URL_API = "https://rickandmortyapi.com/api/character";

const formulario = document.getElementById("formulario");
const busca = document.getElementById("busca");
const status = document.getElementById("status");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("lista");
const anterior = document.getElementById("anterior");
const proxima = document.getElementById("proxima");
const pagina = document.getElementById("pagina");

const traducoes = { Alive: "Vivo", Dead: "Morto", unknown: "Desconhecido" };

let paginaAtual = 1;
// Guarda o filtro da última busca, usado ao trocar de página
let filtro = { name: "", status: "" };

async function carregarPersonagens() {
  mensagem.textContent = "Carregando...";
  lista.innerHTML = "";
  pagina.textContent = "";
  anterior.disabled = true;
  proxima.disabled = true;

  // Monta os parâmetros da URL: ?page=1&name=rick&status=alive
  const parametros = new URLSearchParams({ page: paginaAtual, ...filtro });

  try {
    const resposta = await fetch(`${URL_API}?${parametros}`);

    // A API responde 404 quando nenhum personagem é encontrado
    if (resposta.status === 404) {
      mensagem.textContent = "Nenhum personagem encontrado.";
      return;
    }
    // O fetch não gera erro sozinho em respostas como 429 ou 500
    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status}`);
    }

    const dados = await resposta.json();

    mensagem.textContent = `${dados.info.count} personagens encontrados`;
    dados.results.forEach(criarCard);

    pagina.textContent = `Página ${paginaAtual} de ${dados.info.pages}`;
    anterior.disabled = !dados.info.prev;
    proxima.disabled = !dados.info.next;
  } catch (erro) {
    console.error(erro);
    mensagem.textContent = "Não foi possível carregar. Tente buscar novamente.";
  }
}

function criarCard(personagem) {
  const card = document.createElement("article");

  const imagem = document.createElement("img");
  imagem.src = personagem.image;
  imagem.alt = personagem.name;

  const nome = document.createElement("h2");
  nome.textContent = personagem.name;

  const detalhes = document.createElement("p");
  detalhes.textContent = `${traducoes[personagem.status]} - ${personagem.species}`;

  const origem = document.createElement("p");
  origem.textContent = `Origem: ${personagem.origin.name}`;

  card.append(imagem, nome, detalhes, origem);
  lista.appendChild(card);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede a página de recarregar
  filtro = { name: busca.value.trim(), status: status.value };
  paginaAtual = 1;
  carregarPersonagens();
});

anterior.addEventListener("click", () => {
  paginaAtual--;
  carregarPersonagens();
});

proxima.addEventListener("click", () => {
  paginaAtual++;
  carregarPersonagens();
});

carregarPersonagens();
