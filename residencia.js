const RESIDENCIA = {
  id: "residencia-sf-odonto",
  nome: "Residência em Saúde da Família",
  area: "Odontologia",
  orgao: "SES-DF",
  banca: "IADES",
  prova: "2028",
  inicio: "2026-12-28",
  fim: "2027-01-16",
  dias: 20,
  metaDia: 50,
  granQuestoes: "https://questoes.grancursosonline.com.br/",
};

const RESIDENCIA_BLOCOS = [
  {
    id: "sbc",
    sigla: "SBC",
    nome: "Saúde bucal coletiva e atenção primária",
    diaIni: 1,
    diaFim: 4,
    questoes: 200,
    cor: "#0f766e",
  },
  {
    id: "sus",
    sigla: "SUS",
    nome: "SUS e políticas públicas",
    diaIni: 5,
    diaFim: 7,
    questoes: 150,
    cor: "#0369a1",
  },
  {
    id: "clinica",
    sigla: "Clínica",
    nome: "Clínica integrada",
    diaIni: 8,
    diaFim: 10,
    questoes: 150,
    cor: "#7c3aed",
  },
  {
    id: "promo",
    sigla: "Promoção",
    nome: "Promoção e prevenção",
    diaIni: 11,
    diaFim: 12,
    questoes: 100,
    cor: "#15803d",
  },
  {
    id: "especiais",
    sigla: "Especiais",
    nome: "Pacientes com deficiência e condições sistêmicas",
    diaIni: 13,
    diaFim: 14,
    questoes: 100,
    cor: "#b45309",
  },
  {
    id: "bio",
    sigla: "Bio",
    nome: "Biossegurança",
    diaIni: 15,
    diaFim: 15,
    questoes: 50,
    cor: "#be123c",
  },
  {
    id: "odontope",
    sigla: "Odontoped.",
    nome: "Odontopediatria",
    diaIni: 16,
    diaFim: 16,
    questoes: 50,
    cor: "#c2410c",
  },
  {
    id: "farma",
    sigla: "Farma",
    nome: "Terapêutica medicamentosa",
    diaIni: 17,
    diaFim: 17,
    questoes: 50,
    cor: "#4338ca",
  },
  {
    id: "cancer",
    sigla: "Câncer",
    nome: "Câncer de boca",
    diaIni: 18,
    diaFim: 18,
    questoes: 50,
    cor: "#9f1239",
  },
  {
    id: "simulado",
    sigla: "Simulado",
    nome: "Simulado misto",
    diaIni: 19,
    diaFim: 20,
    questoes: 100,
    cor: "#1d4ed8",
  },
];

function isoResidencia(offset) {
  const d = new Date(`${RESIDENCIA.inicio}T12:00:00`);
  d.setDate(d.getDate() + offset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function dataResidencia(iso) {
  return new Date(`${iso}T12:00:00`);
}

function blocoDoDia(n) {
  return RESIDENCIA_BLOCOS.find((b) => n >= b.diaIni && n <= b.diaFim) || RESIDENCIA_BLOCOS[0];
}

function blocoPorId(id) {
  return RESIDENCIA_BLOCOS.find((b) => b.id === id) || null;
}

function diasResidencia() {
  return Array.from({ length: RESIDENCIA.dias }, (_, i) => {
    const n = i + 1;
    const bloco = blocoDoDia(n);
    const iso = isoResidencia(i);
    return {
      n,
      iso,
      data: dataResidencia(iso),
      blocoId: bloco.id,
      bloco,
      meta: RESIDENCIA.metaDia,
    };
  });
}

function regraNota(pct) {
  if (pct == null || Number.isNaN(pct)) return null;
  if (pct >= 85) {
    return {
      id: "revisao",
      faixa: "85% ou mais",
      titulo: "Só revisão",
      texto: "85% ou mais: só revisão. Não precisa abrir teoria nova neste bloco.",
    };
  }
  if (pct >= 70) {
    return {
      id: "erros",
      faixa: "70% a 84%",
      titulo: "Revisar erros e seguir nas questões",
      texto: "70% a 84%: revisa os erros e continua fazendo questões.",
    };
  }
  return {
    id: "teoria",
    faixa: "Abaixo de 70%",
    titulo: "Teoria intensiva + questões",
    texto: "Abaixo de 70%: teoria intensiva e, em seguida, mais questões.",
  };
}

function percentual(acertos, feitas) {
  const f = Number(feitas);
  const a = Number(acertos);
  if (!Number.isFinite(f) || f <= 0 || !Number.isFinite(a)) return null;
  return Math.round((a / f) * 1000) / 10;
}

function fmtPct(pct) {
  if (pct == null) return "—";
  return `${String(pct).replace(".", ",")}%`;
}

function fmtDataCurta(iso) {
  const d = dataResidencia(iso);
  return d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" });
}

function fmtDataLonga(iso) {
  const d = dataResidencia(iso);
  return d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" });
}

function registroValido(reg) {
  if (!reg) return false;
  const feitas = Number(reg.feitas);
  const acertos = Number(reg.acertos);
  return Number.isFinite(feitas) && Number.isFinite(acertos) && feitas > 0 && acertos >= 0 && acertos <= feitas;
}

function resumoBloco(bloco, registros) {
  const dias = diasResidencia().filter((d) => d.blocoId === bloco.id);
  let feitas = 0;
  let acertos = 0;
  let diasComNota = 0;
  dias.forEach((d) => {
    const reg = registros?.[d.iso];
    if (!registroValido(reg)) return;
    feitas += Number(reg.feitas);
    acertos += Number(reg.acertos);
    diasComNota += 1;
  });
  const pct = percentual(acertos, feitas);
  return {
    bloco,
    dias,
    feitas,
    acertos,
    diasComNota,
    completo: diasComNota === dias.length,
    pct,
    regra: regraNota(pct),
  };
}

function bancoResidencia(id) {
  const mapa = {
    sbc: window.QUESTOES_RES_SBC,
    sus: window.QUESTOES_RES_SUS,
    clinica: window.QUESTOES_RES_CLINICA,
    promo: window.QUESTOES_RES_PROMO,
    especiais: window.QUESTOES_RES_ESPECIAIS,
    bio: window.QUESTOES_RES_BIO,
    odontope: window.QUESTOES_RES_ODONTOPE,
    farma: window.QUESTOES_RES_FARMA,
    cancer: window.QUESTOES_RES_CANCER,
  };
  const lista = mapa[id];
  return Array.isArray(lista) ? lista : [];
}

function questoesSimulado() {
  const fontes = RESIDENCIA_BLOCOS.filter((b) => b.id !== "simulado");
  const misto = [];
  let i = 0;
  while (misto.length < 100) {
    let avancou = false;
    fontes.forEach((bloco) => {
      if (misto.length >= 100) return;
      const q = bancoResidencia(bloco.id)[i];
      if (!q) return;
      avancou = true;
      misto.push({
        ...q,
        id: `${bloco.id}-${q.id}`,
        blocoId: bloco.id,
        tema: `${bloco.sigla} · ${q.tema}`,
      });
    });
    if (!avancou) break;
    i += 1;
  }
  return misto;
}

function questoesDoBlocoResidencia(id) {
  if (id === "simulado") return questoesSimulado();
  return bancoResidencia(id).map((q) => ({ ...q, blocoId: id }));
}

function questoesDoDiaResidencia(dia) {
  const lista = questoesDoBlocoResidencia(dia.blocoId);
  const idx = dia.n - dia.bloco.diaIni;
  return lista.slice(idx * RESIDENCIA.metaDia, idx * RESIDENCIA.metaDia + RESIDENCIA.metaDia);
}

function contagemQuestoesResidencia() {
  const porBloco = {};
  let totalUnicas = 0;
  RESIDENCIA_BLOCOS.forEach((bloco) => {
    const n = questoesDoBlocoResidencia(bloco.id).length;
    porBloco[bloco.id] = n;
    if (bloco.id !== "simulado") totalUnicas += n;
  });
  return { porBloco, totalUnicas, simulado: porBloco.simulado || 0, totalComSimulado: totalUnicas + (porBloco.simulado || 0) };
}

window.CNAPROVADO_RESIDENCIA = {
  RESIDENCIA,
  BLOCOS: RESIDENCIA_BLOCOS,
  diasResidencia,
  blocoDoDia,
  blocoPorId,
  regraNota,
  percentual,
  fmtPct,
  fmtDataCurta,
  fmtDataLonga,
  registroValido,
  resumoBloco,
  bancoResidencia,
  questoesDoBlocoResidencia,
  questoesDoDiaResidencia,
  questoesSimulado,
  contagemQuestoesResidencia,
};
