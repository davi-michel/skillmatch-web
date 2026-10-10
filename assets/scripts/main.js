import { buscarVagas, salvarPerfil, carregarPerfil } from "./dados.js";
import { filtrarElegiveis } from "./filtros.js";
import { criarGerenciadorUI } from "./ui.js";

const ui = criarGerenciadorUI();
let bancoDeVagasGlobal = [];

async function init() {
  const form = document.getElementById("form-perfil");
  const checkRemoto = document.getElementById("filtrar-remoto");
  const containerListaId = "lista-vagas";

  // Gerencia o estado visual de carregamento inicial (RF13)
  ui.mostrarMensagemEstado(containerListaId, "Carregando catálogo de vagas...", "loading");

  try {
    bancoDeVagasGlobal = await buscarVagas();
    
    // Resgata o perfil do LocalStorage para consistência (RF14)
    const perfilSalvo = carregarPerfil();
    if (perfilSalvo) {
      document.getElementById("nome").value = perfilSalvo.nome;
      document.getElementById("uf").value = perfilSalvo.estado;
      document.getElementById("experiencia").value = perfilSalvo.experiencia;
      
      perfilSalvo.habilidades.forEach(hab => {
        const box = document.querySelector(`input[value="${hab}"]`);
        if (box) box.checked = true;
      });
      
      processarMudancaFiltros();
    } else {
      ui.mostrarMensagemEstado(containerListaId, "Defina seus parâmetros para listar vagas elegíveis.", "info");
    }
  } catch (err) {
    ui.mostrarMensagemEstado(containerListaId, `Erro na carga de dados: ${err.message}`, "error");
  }

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    ui.incrementarConsulta();
    processarMudancaFiltros();
  });

  checkRemoto.addEventListener("change", () => {
    if (carregarPerfil()) processarMudancaFiltros();
  });
}

function processarMudancaFiltros() {
  const nome = document.getElementById("nome").value.trim();
  const estado = document.getElementById("uf").value;
  const experiencia = parseInt(document.getElementById("experiencia").value, 10) || 0;
  const incluirRemotas = document.getElementById("filtrar-remoto").checked;

  const habilidades = Array.from(document.querySelectorAll("input[name='habilidade']:checked"))
    .map(input => input.value);

  const perfil = { nome, estado, experiencia, habilidades };
  salvarPerfil(perfil);

  const vagasFiltradas = filtrarElegiveis(bancoDeVagasGlobal, perfil, incluirRemotas);

  if (vagasFiltradas.length === 0) {
    ui.mostrarMensagemEstado("lista-vagas", "Nenhuma vaga elegível encontrada para os filtros selecionados.", "empty");
    document.getElementById("vaga-destaque").innerHTML = "";
    document.getElementById("panorama-regiao").innerHTML = "";
  } else {
    ui.renderizarCards(vagasFiltradas, habilidades, "lista-vagas");
    ui.renderizarDestaqueEPanorama(vagasFiltradas, habilidades, "vaga-destaque", "panorama-regiao");
  }
}

document.addEventListener("DOMContentLoaded", init);


