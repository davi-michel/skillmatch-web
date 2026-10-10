export async function buscarVagas() {
  const resposta = await fetch("./assets/dados/vagas.json");
  if (!resposta.ok) {
    throw new Error("Erro de rede ao buscar o catálogo de vagas de emprego.");
  }
  return await resposta.json();
}

export function salvarPerfil(perfil) {
  localStorage.setItem("skillmatch_perfil", JSON.stringify(perfil));
}

export function carregarPerfil() {
  const dados = localStorage.getItem("skillmatch_perfil");
  return dados ? JSON.parse(dados) : null;
}


