export function elegivel(vaga, perfil, incluirRemotas) {
  if (vaga.estado === perfil.estado) return true;
  return vaga.modalidade === "Remoto" && incluirRemotas;
}

export function filtrarElegiveis(vagas, perfil, incluirRemotas) {
  return vagas.filter(vaga => elegivel(vaga, perfil, incluirRemotas));
}


