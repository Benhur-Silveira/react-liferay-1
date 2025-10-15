const planos = [
  {
    nome: "Superior Nacional",
    codigoRegistroAns: "493118221",

    planoAtivo: true,
  },
  {
    nome: "Superior Nacional Inativo",
    codigoRegistroAns: "493118226",

    planoAtivo: false,
  },
  {
    nome: "Uniplan PJ",
    codigoRegistroAns: "466350121",

    planoAtivo: true,
  },
];

const planosOrdenados = planos.sort((a, b) => {
  // Ativos primeiro
  if (a.planoAtivo !== b.planoAtivo) {
    return a.planoAtivo ? -1 : 1;
  }

  // Se ambos forem iguais em planoAtivo, ordena pelo código
  return b.codigoRegistroAns.localeCompare(a.codigoRegistroAns);
});

console.log(planosOrdenados);
