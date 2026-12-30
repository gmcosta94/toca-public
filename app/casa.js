// A casa inventada da demonstração. Nenhum dado aqui é de uma casa real.
//
// As datas são contadas a partir de hoje, para a tela fazer sentido em qualquer dia:
// `ha` lista há quantos dias a tarefa foi feita, da mais recente para a mais antiga.
// Nas tarefas de dia fixo, `vezes` diz quantas ocorrências passadas já têm registro.
window.CASA = {
  pessoas: { eu: 'Você', lia: 'Lia' },

  tarefas: [
    { name: 'Trocar a roupa de cama', group: 'Roupas', every: 10, unit: 'dias', ha: [12, 24, 33, 44] },
    { name: 'Regar as plantas da sala', group: 'Plantas', every: 4, unit: 'dias', ha: [4, 8, 13, 17, 21], notes: 'A samambaia pede mais água que as outras. O cacto, só uma vez por mês.' },
    { name: 'Limpar o filtro da máquina de lavar', group: 'Limpeza', every: 30, unit: 'dias', ha: [30, 63] },
    { name: 'Separar o lixo reciclável', group: 'Limpeza', mode: 'weekday', weekday: 4, every: 1, vezes: 4 },
    { name: 'Aspirar a casa', group: 'Limpeza', mode: 'weekday', weekday: 6, every: 1, vezes: 5 },
    { name: 'Lavar as toalhas', group: 'Roupas', every: 1, unit: 'semanas', ha: [3, 10, 18] },
    { name: 'Virar o colchão', group: 'Quarto', every: 3, unit: 'meses', ha: [86, 180] },
    { name: 'Adubar as plantas', group: 'Plantas', mode: 'monthday', day: 5, every: 1, vezes: 3 },
    { name: 'Limpar a geladeira', group: 'Limpeza', every: 6, unit: 'semanas', ha: [20, 65] },
    { name: 'Vermífugo da gata', group: 'Gata', every: 3, unit: 'meses', ha: [58, 151], notes: 'Conferir o peso antes. Anotar a data na carteirinha.' },
    { name: 'Trocar o refil do filtro de água', group: 'Cozinha', every: 6, unit: 'meses', ha: [110] },
    { name: 'Descongelar o freezer', group: 'Cozinha', every: 1, unit: 'anos', ha: [] },
  ],

  // [nome, observação, quantidade a comprar (0 = não precisa), já está no carrinho]
  compras: {
    despensa: [
      ['Arroz', '5 kg', 1, true], ['Feijão', '1 kg', 2, true], ['Macarrão', '', 0], ['Azeite', '500 ml', 1],
      ['Café', 'moído', 2], ['Aveia', '', 0], ['Molho de tomate', '', 0], ['Farinha de trigo', '', 0], ['Sal', '', 0],
    ],
    feira: [['Banana', '', 1], ['Tomate', '', 6], ['Alface', '', 0], ['Cebola', '', 0], ['Alho', '', 0], ['Limão', '', 4]],
    geladeira: [['Leite', 'integral', 3], ['Ovos', 'dúzia', 1, true], ['Manteiga', '', 0], ['Queijo minas', '', 0], ['Iogurte', 'natural', 0]],
    congelados: [['Pão de queijo', '', 1], ['Ervilha', '', 0], ['Polpa de maracujá', '', 0]],
    limpeza: [['Detergente', '', 2], ['Sabão líquido', '3 L', 0], ['Esponja', '', 0], ['Saco de lixo', '50 L', 0]],
    higiene: [['Papel higiênico', '', 1], ['Sabonete', '', 0], ['Pasta de dente', '', 0]],
    outros: [['Areia da gata', '4 kg', 0], ['Pilha', 'AAA', 0]],
  },

  // `prazo` em dias a partir de hoje; `criado` e `feito` em dias atrás
  lembretes: [
    { title: 'Agendar a manutenção do ar-condicionado', notes: 'Pedir orçamento em duas empresas antes de fechar.', prazo: -2, criado: 9, por: 'lia' },
    { title: 'Devolver a furadeira do vizinho', prazo: 0, criado: 4, por: 'eu' },
    { title: 'Marcar a vacina da gata', notes: 'De preferência num sábado de manhã.', prazo: 5, criado: 6, por: 'eu' },
    { title: 'Comprar lâmpada para o corredor', notes: 'Soquete E27, luz quente.', criado: 2, por: 'lia' },
    { title: 'Ver o conserto da persiana do quarto', criado: 12, por: 'eu' },
    { title: 'Renovar o seguro da casa', criado: 30, por: 'eu', feito: 8, feitoPor: 'lia' },
    { title: 'Trocar a borracha da panela de pressão', criado: 21, por: 'lia', feito: 15, feitoPor: 'eu' },
  ],
};
