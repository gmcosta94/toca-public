// Faz o app rodar fora do claude.ai.
//
// No ar, `window.claude` dá ao app um banco de documentos compartilhado e a
// identidade de quem abriu. Aqui, o mesmo contrato é atendido pelo localStorage,
// com a casa inventada de casa.js. Abra com `?zerar` para voltar ao começo.
(() => {
  if (window.claude) return;
  const CHAVE = 'toca.demo';
  const { pessoas, tarefas, compras, lembretes } = window.CASA;
  const EU = 'eu', OUTRA = Object.keys(pessoas).find(p => p !== EU);

  // ---------- Datas ----------
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dia = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
  const instante = n => dia(n).toISOString();
  function ocorrencias({ mode, weekday, day, vezes }) { // dias fixos antes de hoje, do mais recente ao mais antigo
    const datas = [];
    for (let n = 1; datas.length < vezes; n++) {
      const d = dia(-n);
      if (mode === 'weekday' ? d.getDay() === weekday : d.getDate() === day) datas.push(iso(d));
    }
    return datas;
  }

  // ---------- Semente ----------
  function semente() {
    const docs = {};
    tarefas.forEach(({ ha, vezes, ...t }, i) => {
      const datas = ha ? ha.map(n => iso(dia(-n))) : ocorrencias({ ...t, vezes });
      const history = datas.map((date, k) => ({ date, by: (i + k) % 2 ? EU : OUTRA }));
      docs[`tasks/t${i}`] = {
        mode: 'interval', unit: 'dias', day: 1, weekday: 1, notes: '', ...t,
        history, lastDone: history[0]?.date ?? null, lastBy: history[0]?.by ?? null, createdAt: instante(-200),
      };
    });
    let n = 0;
    for (const [section, itens] of Object.entries(compras)) {
      for (const [name, note, qty, inCart = false] of itens) {
        docs[`shop/i${n++}`] = { name, note, section, need: qty > 0, qty: qty || 1, inCart, lastBought: null, markedBy: qty ? EU : null, createdAt: instante(-200) };
      }
    }
    lembretes.forEach((r, i) => {
      const feito = r.feito !== undefined;
      docs[`reminders/r${i}`] = {
        title: r.title, notes: r.notes || '', due: r.prazo === undefined ? null : iso(dia(r.prazo)),
        createdBy: r.por, createdAt: instante(-r.criado),
        done: feito, doneAt: feito ? instante(-r.feito) : null, doneBy: feito ? r.feitoPor : null,
      };
    });
    return docs;
  }

  // ---------- Banco ----------
  let docs;
  try {
    if (new URLSearchParams(location.search).has('zerar')) localStorage.removeItem(CHAVE);
    docs = JSON.parse(localStorage.getItem(CHAVE));
  } catch { /* sem armazenamento */ }
  docs ||= semente();

  const ouvintes = new Set();
  const gravar = () => {
    try { localStorage.setItem(CHAVE, JSON.stringify(docs)); } catch { /* só em memória */ }
    ouvintes.forEach(f => f());
  };
  const doc = caminho => ({
    set: async dados => { docs[caminho] = { ...dados }; gravar(); },
    update: async dados => {
      if (!docs[caminho]) throw new Error(`Não existe: ${caminho}`);
      docs[caminho] = { ...docs[caminho], ...dados }; gravar();
    },
    delete: async () => { delete docs[caminho]; gravar(); },
  });
  const db = {
    doc,
    collection: nome => ({
      doc: (id = crypto.randomUUID()) => doc(`${nome}/${id}`),
      onSnapshot: f => {
        const avisar = () => f({
          metadata: { fromCache: false },
          docs: Object.keys(docs).filter(c => c.startsWith(nome + '/'))
            .map(c => ({ id: c.slice(nome.length + 1), data: () => docs[c] })),
        });
        ouvintes.add(avisar);
        queueMicrotask(avisar);
        return () => ouvintes.delete(avisar);
      },
    }),
  };

  // ---------- Identidade ----------
  const user = {
    id: async () => EU,
    can: async () => true,
    profiles: async ids => Object.fromEntries(ids.map(id => [id, { name: pessoas[id], isMe: id === EU }])),
  };

  window.claude = { use: async recurso => ({ db, user })[recurso] ?? null };
})();
