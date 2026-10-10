export class Vaga {
  constructor(dados) {
    this.id = dados.id;
    this.empresa = dados.empresa;
    this.cargo = dados.cargo;
    this.requisitos = dados.requisitos;
    this.salario = dados.salario;
    this.modalidade = dados.modalidade;
    this.estado = dados.estado;
  }

  calcularCompatibilidade(habilidadesCandidato) {
    if (!habilidadesCandidato || habilidadesCandidato.length === 0) return 0;
    const atendidos = this.requisitos.filter(req => habilidadesCandidato.includes(req)).length;
    return Math.round((atendidos / this.requisitos.length) * 100);
  }

  classificarCompatibilidade(percentual) {
    if (percentual >= 80) return "Alta";
    if (percentual >= 50) return "Média";
    return "Baixa";
  }

  rotulo() {
    return `${this.cargo} na empresa ${this.empresa} (${this.estado})`;
  }
}

export class VagaRemota extends Vaga {
  constructor(dados) {
    super(dados);
    this.abrangencia = dados.abrangencia || "Nacional";
  }

  // Polimorfismo: Sobrescreve o rótulo original justificando a herança (RF07)
  rotulo() {
    return `${super.rotulo()} - Atuação Remota (${this.abrangencia})`;
  }
}


