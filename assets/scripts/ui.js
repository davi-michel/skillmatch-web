import { Vaga, VagaRemota } from "./motor.js";

// Closure técnica para encapsular o estado de interações do painel (RF08)
export function criarGerenciadorUI() {
  let contagemConsultasRealizadas = 0;

  return {
    obterContador: () => contagemConsultasRealizadas,
    incrementarConsulta: () => { contagemConsultasRealizadas++; },

    renderizarCards(vagas, habilidadesCandidato, containerId) {
      const container = document.getElementById(containerId);
      container.innerHTML = "";

      vagas.forEach(dadosVaga => {
        const vagaInstanciada = dadosVaga.modalidade === "Remoto" 
          ? new VagaRemota(dadosVaga) 
          : new Vaga(dadosVaga);

        const pct = vagaInstanciada.calcularCompatibilidade(habilidadesCandidato);
        const classe = vagaInstanciada.classificarCompatibilidade(pct);

        const card = document.createElement("article");
        card.classList.add("vaga-card", `compatibilidade-${classe.toLowerCase()}`);
        card.setAttribute("tabindex", "0"); // Acessibilidade por teclado (RF09)

        card.innerHTML = `
          <h3>${vagaInstanciada.rotulo()}</h3>
          <p><strong>Salário oferecido:</strong> R$ ${dadosVaga.salario.toFixed(2)}</p>
          <p><strong>Exigências técnicas:</strong> ${vagaInstanciada.requisitos.join(", ")}</p>
          <div class="badge-compatibilidade">Aderência: ${pct}% (${classe})</div>
        `;
        container.appendChild(card);
      });
    },

    renderizarDestaqueEPanorama(vagas, habilidadesCandidato, destaqueId, panoramaId) {
      const containerDestaque = document.getElementById(destaqueId);
      const containerPanorama = document.getElementById(panoramaId);
      
      containerDestaque.innerHTML = "";
      containerPanorama.innerHTML = "";

      if (vagas.length === 0) return;

      // Métodos de array iterativos combinados (RF06)
      const mapeadas = vagas.map(v => {
        const inst = v.modalidade === "Remoto" ? new VagaRemota(v) : new Vaga(v);
        return { inst, pct: inst.calcularCompatibilidade(habilidadesCandidato) };
      });

      // Busca a melhor vaga com o reduce (RF05, RF06)
      const melhor = mapeadas.reduce((max, atual) => atual.pct > max.pct ? atual : max, mapeadas[0]);

      // Panorama com o cálculo da média ponderada via reduce (RF18)
      const somaTotal = mapeadas.reduce((acc, v) => acc + v.pct, 0);
      const mediaAderencia = somaTotal / mapeadas.length;

      // Caixa de recomendação de estudos baseada em lacunas de skills (RF05)
      const faltantes = melhor.inst.requisitos.filter(req => !habilidadesCandidato.includes(req));
      const recomendacaoText = faltantes.length > 0 
        ? `Focado no seu perfil, sugerimos estudar: <strong>${faltantes.join(", ")}</strong>.`
        : "Excelente! Você preenche todos os requisitos técnicos para esta vaga.";

      containerDestaque.innerHTML = `
        <article class="card-destaque">
          <h3>🌟 Oportunidade Altamente Compatível</h3>
          <h4>${melhor.inst.rotulo()}</h4>
          <p>Seu percentual de aderência: <strong>${melhor.pct}%</strong></p>
          <p class="estudo-box">${recomendacaoText}</p>
        </article>
      `;

      containerPanorama.innerHTML = `
        <div class="panorama-box">
          <p>Média de compatibilidade da região: <strong>${mediaAderencia.toFixed(1)}%</strong></p>
          <p>Vagas compatíveis mapeadas: <strong>${vagas.length}</strong></p>
        </div>
      `;
    },

    mostrarMensagemEstado(containerId, mensagem, tipo = "info") {
      const container = document.getElementById(containerId);
      container.innerHTML = `
        <div class="status-mensagem state-${tipo}" aria-live="polite">
          <p>${mensagem}</p>
        </div>
      `;
    }
  };
}


