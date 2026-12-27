const PLANO_INICIO = "2026-09-14";
const PLANO_INICIO_AMANDA = "2026-10-13";
const PLANO_DIAS = 30;
const PLANO_INICIO_AMANDA_CGU = "2026-10-14";
const PLANO_DIAS_AMANDA_CGU = 60;

const EMAIL_GABRIEL = "ggabriel.ferreira.099@gmail.com";

const CONCURSOS = {
  sedf: { id: "sedf", nome: "SEDF", banca: "Quadrix", cargo: "Gestor TI" },
  pmdf: { id: "pmdf", nome: "PM DF", banca: "Cebraspe", cargo: "área policial" },
  tcego: { id: "tcego", nome: "TCE-GO", banca: "FCC", cargo: "Técnico TI" },
  cgu: { id: "cgu", nome: "CGU", banca: "Cebraspe", cargo: "AFFC · TI" },
  sesodonto: {
    id: "sesodonto",
    nome: "SES Odontologia",
    banca: "IBFC (2022) · 2027 a definir",
    cargo: "Cirurgião-dentista",
  },
  sesdf: {
    id: "sesdf",
    nome: "SES-DF",
    banca: "Cebraspe",
    cargo: "Analista de Sistemas",
  },
};

const CONCURSOS_ORDEM = ["sedf", "pmdf", "tcego", "cgu", "sesodonto", "sesdf"];
const CONCURSOS_GABRIEL = ["sedf", "pmdf", "tcego", "cgu"];
const CONCURSOS_GABRIEL_SES_SEDF = ["sesdf", "sedf"];
const CONCURSOS_AMANDA = ["cgu", "sedf", "sesodonto"];
const CONCURSOS_VELHOS_AMANDA = ["pmdf", "tcego"];
const CONCURSOS_SPRINT_AMANDA = ["sedf", "sesodonto"];

const MATERIA_APP = {
  adm: "dadm",
  const: "dc",
  pt: "pt",
  ti: "ti",
  red: "red",
  df: "df",
  legedu: "legedu",
  ing: "ing",
  rlm: "rlm",
  dh: "dh",
  crim: "crim",
  legispm: "legispm",
  dfmul: "dfmul",
  admpub: "admpub",
  penal: "penal",
  procpen: "procpen",
  penex: "penex",
  penmil: "penmil",
  procpenmil: "procpenmil",
  fin: "fin",
  legisgo: "legisgo",
  orc: "orc",
  controle: "controle",
  aud: "aud",
  lic: "lic",
  prev: "prev",
};
const APP_MATERIA = {
  dadm: "adm",
  dc: "const",
  pt: "pt",
  ti: "ti",
  red: "red",
};

const BLOCO_TITULO = {
  gerais: "Conhecimentos gerais",
  complementares: "Conhecimentos complementares",
  especificos: "Conhecimentos específicos",
  discursiva: "Discursiva",
  fora: "Fora deste edital",
};

const BLOCO_CURTO = {
  gerais: "Gerais",
  complementares: "Complementares",
  especificos: "Específicos",
  discursiva: "Discursiva",
  fora: "Fora",
};

const BLOCOS_PROVA = {
  sedf: {
    prova: "Quadrix 2022: 40 básicos + 30 complementares + 50 específicos + dissertação.",
    provaAmanda:
      "Plano B: Analista SEDF (qualquer superior, diploma na posse). Até o edital (previsão nov/2026) estuda SÓ gerais: PT, D.Adm raso, CF/LODF e dissertação curta. Específico do cargo fica para pós-edital.",
    grupos: [
      {
        id: "gerais",
        lead: "Básicos do Gestor. Informática aqui é Windows/Office/Google, não o específico de redes.",
        leadAmanda:
          "Só gerais, até sair o edital. Português e D.Adm no app. Informática e o específico de Analista/Monitor ficam de fora deste cronograma.",
        itens: [
          { id: "pt", nome: "Português" },
          { id: "ti", nome: "Informática básica", soGabriel: true },
          { id: "adm", nome: "D.Adm" },
          { id: "df", nome: "Distrito Federal", semConteudo: true },
          { id: "atual", nome: "Atualidades", semConteudo: true, soAmanda: true },
        ],
      },
      {
        id: "complementares",
        lead: "Legislação do Gestor (não é o bloco pedagógico do professor). D.Const no app cobre a fatia da CF.",
        leadAmanda: "CF (princípios, art. 37) e LODF. Educação na CF e legislação educacional são magistério — não entra agora.",
        itens: [
          { id: "const", nome: "D.Const (educação na CF)", nomeAmanda: "D.Const (CF e LODF)" },
          { id: "legedu", nome: "Legislação educacional", semConteudo: true, soGabriel: true },
        ],
      },
      {
        id: "especificos",
        soGabriel: true,
        lead: "Cargo Gestor TI. Ainda sem bateria própria; o recorte de redes/SQL/segurança no app está no TCE-GO.",
        itens: [],
        extras: [
          "Desenvolvimento de sistemas",
          "Banco de dados e SQL",
          "Arquitetura de software",
          "Engenharia de software",
          "Segurança da informação",
          "Redes e infraestrutura",
          "Governança de TI",
        ],
      },
      {
        id: "especificos",
        soAmanda: true,
        lead: "Não estuda agora. O específico do Analista/Monitor só entra quando o edital sair. Até lá o tempo vai para odontologia e para os gerais da SEDF.",
        itens: [],
        extras: ["Específico do cargo — só depois do edital"],
      },
      {
        id: "discursiva",
        lead: "Dissertação de atualidades, 20–30 linhas.",
        leadAmanda: "Dissertação curta de atualidades (geral). Sem tema de pedagogia até o edital.",
        itens: [{ id: "red", nome: "Redação", soNav: false }],
      },
    ],
  },
  pmdf: {
    prova: "CFO Cebraspe 2025: 40 gerais + 40 específicos + discursiva.",
    grupos: [
      {
        id: "gerais",
        lead: "Conhecimentos gerais do CFO 2025. Só Português tem bateria no app por enquanto.",
        itens: [
          { id: "pt", nome: "Português" },
          { id: "legispm", nome: "Legislação da PMDF", semConteudo: true },
          { id: "dfmul", nome: "DF e política para mulheres", semConteudo: true },
          { id: "dh", nome: "Direitos humanos", semConteudo: true },
          { id: "crim", nome: "Criminologia", semConteudo: true },
          { id: "rlm", nome: "Raciocínio lógico", semConteudo: true },
          { id: "ing", nome: "Inglês", semConteudo: true },
        ],
      },
      {
        id: "especificos",
        lead: "Específicos do CFO. D.Const e D.Adm já têm questões; o resto entra depois.",
        itens: [
          { id: "admpub", nome: "Administração", semConteudo: true },
          { id: "const", nome: "D.Const" },
          { id: "adm", nome: "D.Adm" },
          { id: "penal", nome: "Direito penal", semConteudo: true },
          { id: "procpen", nome: "Processual penal", semConteudo: true },
          { id: "penex", nome: "Leg. penal extravagante", semConteudo: true },
          { id: "penmil", nome: "Penal militar", semConteudo: true },
          { id: "procpenmil", nome: "Processual penal militar", semConteudo: true },
        ],
      },
      {
        id: "fora",
        lead: "Informática não cai no CFO 2025. No plano do Gabriel ainda aparece como recorte antigo.",
        itens: [{ id: "ti", nome: "TI / Informática", soGabriel: true }],
      },
      {
        id: "discursiva",
        lead: "1 questão discursiva dos específicos (até 30 linhas).",
        itens: [{ id: "red", nome: "Redação", soNav: false }],
      },
    ],
  },
  tcego: {
    provaGabriel: "Técnico TI · FCC: 25 gerais (PT 10 + RLM 10 + legislação 5) + 45 específicos (peso 2).",
    provaAmanda: "ACE Controle · FCC: 60 gerais + 40 específicos (controle, auditoria, orçamento).",
    grupos: [
      {
        id: "gerais",
        lead: "Quadro oficial dos gerais. Só PT, D.Const e D.Adm têm bateria no app.",
        itens: [
          { id: "pt", nome: "Português" },
          { id: "const", nome: "D.Const" },
          { id: "adm", nome: "D.Adm" },
          { id: "fin", nome: "Direito financeiro", semConteudo: true },
          { id: "legisgo", nome: "Legislação de Goiás", semConteudo: true },
        ],
      },
      {
        id: "especificos",
        leadGabriel: "45 de TI (peso 2). Maior n: IA (9), desenvolvimento (5), SO/redes/nuvem (5). Só parte tem questões no app.",
        leadAmanda: "Controle, auditoria, orçamento, licitações e previdência. Ainda sem bateria no app.",
        itens: [
          { id: "ti", nome: "TI (IA, dev, redes, SQL, segurança)", soGabriel: true },
          { id: "orc", nome: "Orçamento público", semConteudo: true },
          { id: "controle", nome: "Controle externo", semConteudo: true },
          { id: "aud", nome: "Auditoria", semConteudo: true },
          { id: "lic", nome: "Licitações e contratos", soAmanda: true, semConteudo: true },
          { id: "prev", nome: "Previdência", soAmanda: true, semConteudo: true },
        ],
      },
      {
        id: "discursiva",
        lead: "Estudo de caso, não dissertação ENEM.",
        itens: [{ id: "red", nome: "Redação", soNav: false }],
      },
    ],
  },
  cgu: {
    prova:
      "AFFC Cebraspe 2026: 40 básicos (P1) + 40 complementares (P2) + 90 específicos (P3, peso 2) + discursiva P4 (2 questões).",
    provaGabriel:
      "AFFC · TI (infra/dev) · Cebraspe: 40 básicos + 40 complementares + 90 específicos (peso 2) + discursiva (complementares 30 pts + situação-problema de TI 70 pts). Prova 13/12/2026. Inscrições 10/10 a 04/11/2026.",
    provaAmanda:
      "Sprint 60 dias (14/10 a 12/12) · AFFC Auditoria · Cebraspe. P3 (90, peso 2) manda na nota: auditoria, orçamento, contratações e integridade. P1/P2 só o que a banca realmente cobra (adm, CF, ética, controle, LAI). Sem TI, sem odontologia, sem PT na objetiva. Meta: 200 itens/dia. Prova 13/12/2026.",
    grupos: [
      {
        id: "gerais",
        lead: "P1 — 40 itens C/E (peso 1). Não é PT/D.Adm/D.Const com n próprio: Estado/democracia/direitos, sociedade, ética pública e administração pública. D.Const e D.Adm no app cobrem fatias. Português só na discursiva.",
        leadAmanda:
          "P1 — 40 C/E (corte 8). No sprint: Administração pública, CF (princípios, art. 37, poderes, arts. 70–74) e ética (12.813 e 9.784). Sociedade/ciência política ficam de fora — custo de oportunidade contra o P3.",
        itens: [
          { id: "const", nome: "D.Const (Estado, democracia e direitos)" },
          { id: "adm", nome: "D.Adm / Administração pública" },
          { id: "eticapub", nome: "Ética pública", semConteudo: true },
        ],
        extras: [
          "Ciência política e corrupção como fenômeno",
          "Sociedade, desigualdades e políticas públicas",
          "PPA, LDO, LOA (noção)",
        ],
        extrasAmanda: ["PPA, LDO e LOA só na fatia de planejamento do P1 — o orçamento pesado é P3"],
      },
      {
        id: "complementares",
        lead: "P2 — 40 itens C/E (peso 1). Controle interno da CGU, auditoria introdutória, governança, LAI/ouvidoria e dados/IA. Ainda sem bateria própria; D.Adm de controle no app ajuda.",
        leadAmanda:
          "P2 — 40 C/E (corte 12, mais duro que o P1). Controle interno × TCU, LAI, fundamentos de auditoria. Dados/IA: o suficiente para não zerar, não é o miolo do cargo 1.",
        itens: [
          { id: "controle", nome: "Controle interno (CGU)", semConteudo: true },
          { id: "aud", nome: "Fundamentos de auditoria", semConteudo: true },
        ],
        extras: [
          "Governança, riscos e integridade",
          "LAI, ouvidoria e participação",
          "Dados, evidências e IA responsável",
        ],
        extrasAmanda: ["LAI, ouvidoria e integridade — cruza com o P3", "Dados e IA: revisão curta, não 200/dia"],
      },
      {
        id: "especificos",
        leadGabriel:
          "P3 — 90 itens C/E (peso 2). Recorte do plano: Infraestrutura de TI + Desenvolvimento de Sistemas. Ciência de dados entra como extra (cargo 2). Auditoria (cargo 1) fica de fora.",
        leadAmanda:
          "P3 — 90 C/E (peso 2). É o concurso. Recorte do sprint: cargo 1 Auditoria. TI e ciência de dados ficam de fora. Ordem: auditoria governamental, orçamento/contabilidade, contratações, integridade/responsabilização.",
        itens: [
          { id: "ti", nome: "TI (redes, nuvem, segurança, Java/SQL)", soGabriel: true },
          { id: "aud", nome: "Auditoria governamental", soAmanda: true, semConteudo: true },
          { id: "orc", nome: "Orçamento e contabilidade pública", soAmanda: true, semConteudo: true },
          { id: "fin", nome: "Finanças públicas", soAmanda: true, semConteudo: true },
          { id: "lic", nome: "Auditoria de contratações", soAmanda: true, semConteudo: true },
        ],
        extrasGabriel: [
          "Ciência de dados e IA (cargo 2, se for fazer)",
          "Nuvem, virtualização e IaC",
          "Cibersegurança e continuidade",
          "Java, Spring e SQL",
          "DevSecOps e qualidade",
        ],
        extrasAmanda: [
          "Avaliação, consultoria e apuração",
          "Integridade, transparência e responsabilização",
          "Transferências e execução de recursos",
        ],
      },
      {
        id: "discursiva",
        lead: "P4 — 2 questões: complementares até 30 linhas (30 pts) + situação-problema dos específicos de TI (70 pts). 3h30. Português conta na correção.",
        leadAmanda:
          "P4 — 2 questões: complementares até 30 linhas (30 pts) + situação-problema de auditoria (70 pts). 3h30. Português só aqui, não na objetiva.",
        itens: [{ id: "red", nome: "Redação", soNav: false }],
      },
    ],
  },
  sesodonto: {
    prova:
      "Foco principal. Pré-edital (concurso efetivo de dentista ainda sem data). Recorte da SES-DF / IBFC 2022, Cirurgião-dentista: clínica, SUS, ética e gerais de saúde. PT da SEDF também vale aqui.",
    grupos: [
      {
        id: "gerais",
        lead: "Gerais da SES-DF 2022 (IBFC). PT já tem bateria no app; SUS, DF e legislação geral entram como mapa até ter questão própria.",
        itens: [
          { id: "pt", nome: "Português" },
          { id: "adm", nome: "D.Adm / LC 840" },
          { id: "const", nome: "D.Const / CF" },
          { id: "df", nome: "Distrito Federal", semConteudo: true },
          { id: "sus", nome: "SUS e legislação de saúde", semConteudo: true },
        ],
      },
      {
        id: "especificos",
        lead: "Específicos de cirurgião-dentista. Ainda sem bateria no app — o plano aponta o que estudar fora, no recorte da prova de 2022.",
        itens: [
          { id: "odonto", nome: "Odontologia clínica", semConteudo: true },
          { id: "odcollect", nome: "Odontologia em saúde coletiva", semConteudo: true },
          { id: "odontoetica", nome: "Ética CFO e biossegurança", semConteudo: true },
        ],
        extras: [
          "Dentística",
          "Endodontia",
          "Periodontia",
          "Cirurgia bucomaxilofacial",
          "Odontopediatria",
          "Radiologia odontológica",
          "Farmacologia e anestesiologia",
          "Semiologia e patologia bucal",
          "Urgências odontológicas",
          "ESF e saúde bucal na atenção básica",
        ],
      },
    ],
  },
};

function materiaParaApp(id) {
  return MATERIA_APP[id] || id;
}

function materiaDoApp(appId) {
  return APP_MATERIA[appId] || appId;
}

function cargoDoConcurso(id, pessoa) {
  const c = CONCURSOS[id];
  if (!c) return id;
  if (id === "tcego") return pessoa === "amanda" ? "ACE · Controle Externo" : "Técnico · TI";
  if (id === "sedf") return pessoa === "amanda" ? "Analista (qualquer superior) · só gerais até o edital" : c.cargo;
  if (id === "cgu") return pessoa === "amanda" ? "AFFC · Auditoria" : c.cargo;
  return c.cargo;
}

function gruposDoConcurso(concurso, pessoa) {
  const p = normalizarPessoa(pessoa);
  const def = BLOCOS_PROVA[concurso];
  if (!def) return [];
  return (def.grupos || [])
    .map((g) => {
      if (g.soGabriel && p === "amanda") return null;
      const itens = (g.itens || [])
        .filter((it) => !(it.soGabriel && p === "amanda"))
        .filter((it) => !(it.soAmanda && p !== "amanda"))
        .map((it) => ({
          ...it,
          nome: p === "amanda" ? it.nomeAmanda || it.nome : it.nome,
          appId: materiaParaApp(it.id),
          nav: it.soNav !== false && it.id !== "red",
        }));
      const extras =
        p === "amanda" ? g.extrasAmanda || g.extras || [] : g.extrasGabriel || g.extras || [];
      const lead = p === "amanda" ? g.leadAmanda || g.lead : g.leadGabriel || g.lead;
      if (!itens.length && !extras.length) return null;
      return {
        id: g.id,
        titulo: BLOCO_TITULO[g.id] || g.id,
        curto: BLOCO_CURTO[g.id] || g.id,
        lead: lead || "",
        itens,
        extras,
      };
    })
    .filter(Boolean);
}

function provaDoConcurso(concurso, pessoa) {
  const def = BLOCOS_PROVA[concurso];
  if (!def) return "";
  const p = normalizarPessoa(pessoa);
  if (p === "amanda") return def.provaAmanda || def.prova || "";
  return def.provaGabriel || def.prova || "";
}

function blocoProvaDoConcurso(concurso, pessoa) {
  const c = CONCURSOS[concurso];
  if (!c) return null;
  const p = normalizarPessoa(pessoa);
  return {
    id: concurso,
    nome: c.nome,
    banca: c.banca,
    cargo: cargoDoConcurso(concurso, p),
    prova: provaDoConcurso(concurso, p),
    grupos: gruposDoConcurso(concurso, p),
  };
}

function mapaProva(pessoa, concursos) {
  return listaConcursos(concursos, pessoa).map((id) => blocoProvaDoConcurso(id, pessoa)).filter(Boolean);
}

function blocoDaMateria(concurso, materia, pessoa) {
  const mid = materiaDoApp(materia);
  const grupos = gruposDoConcurso(concurso, pessoa);
  for (const g of grupos) {
    if (g.itens.some((it) => it.id === mid || it.appId === materia)) return g;
  }
  return null;
}

const PLANOS = {
  gabriel: {
    id: "gabriel",
    dono: "Gabriel",
    email: EMAIL_GABRIEL,
    materias: "D.Adm, D.Const, Português, TI e redação",
  },
  amanda: {
    id: "amanda",
    dono: "Amanda",
    materias: "Sprint CGU 60 dias: auditoria, controle, D.Adm, D.Const, ética e discursiva (meta 200 itens/dia)",
  },
};

function concursosDaPessoa(pessoa) {
  return normalizarPessoa(pessoa) === "amanda" ? CONCURSOS_AMANDA.slice() : CONCURSOS_GABRIEL.slice();
}

function concursosPadrao(pessoa) {
  return normalizarPessoa(pessoa) === "amanda" ? ["cgu"] : ["sedf"];
}

function listaConcursos(arg, pessoa) {
  const p = normalizarPessoa(pessoa);
  const ordem = concursosDaPessoa(p);
  const raw = Array.isArray(arg) ? arg : arg == null || arg === "" ? [] : [arg];
  const lower = raw.map((c) => String(c || "").toLowerCase());
  const ids = ordem.filter((id) => lower.includes(id));
  if (p === "amanda") {
    const tinhaVelho = lower.some((c) => CONCURSOS_VELHOS_AMANDA.includes(c));
    const soSprintAntigo =
      ids.length && ids.every((id) => CONCURSOS_SPRINT_AMANDA.includes(id)) && !lower.includes("cgu");
    if (tinhaVelho || soSprintAntigo || !ids.length) return concursosPadrao(p);
  }
  return ids.length ? ids : concursosPadrao(p);
}

function chaveConcursos(arg, pessoa) {
  return listaConcursos(arg, pessoa).join("+");
}

function nomesConcursos(arg, pessoa) {
  return listaConcursos(arg, pessoa)
    .map((id) => CONCURSOS[id]?.nome || id)
    .join(" · ");
}

function normalizarConcurso(id, pessoa) {
  return listaConcursos(id, pessoa)[0];
}

function normalizarPessoa(id) {
  return id === "amanda" ? "amanda" : "gabriel";
}

function metaPlano(pessoa, concurso) {
  const p = normalizarPessoa(pessoa);
  const ids = listaConcursos(concurso, p);
  const c = CONCURSOS[ids[0]];
  const base = PLANOS[p];
  const alvo =
    ids.length === 1
      ? `${c.nome} · ${cargoDoConcurso(ids[0], p)} · ${c.banca}`
      : nomesConcursos(ids, p);
  return {
    ...base,
    concurso: ids[0],
    concursos: ids,
    alvo,
    materias: base.materias,
  };
}

function janelaDoPlano(pessoa, concursos) {
  const p = normalizarPessoa(pessoa);
  const ids = listaConcursos(concursos, p);
  if (p === "amanda" && ids.includes("cgu")) {
    return {
      inicio: PLANO_INICIO_AMANDA_CGU,
      dias: PLANO_DIAS_AMANDA_CGU,
      semanaMax: 8,
      prova: "2026-12-13",
      metaItens: 200,
    };
  }
  if (p === "amanda") {
    return { inicio: PLANO_INICIO_AMANDA, dias: PLANO_DIAS, semanaMax: 3, prova: "", metaItens: 0 };
  }
  return { inicio: PLANO_INICIO, dias: PLANO_DIAS, semanaMax: 3, prova: "", metaItens: 0 };
}

function dataDoPlano(offset, inicio) {
  const d = new Date(`${inicio || PLANO_INICIO}T12:00:00`);
  d.setDate(d.getDate() + offset);
  return d;
}

function isoData(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function bloco(materia, titulo, fazer) {
  return { materia, titulo, fazer };
}

const CICLOS = {
  sedf: {
    adm: [
      bloco("D.Adm", "Fontes, conceito e objeto", "SEDF/Quadrix. Tópico 1 (Thállius). Q1–50 no app, sem embaralhar. Anota o que errar."),
      bloco("D.Adm", "Organização administrativa", "Quadrix cobra muito: direta, indireta, desconcentração. Tópicos 3 a 7 no app (Q101–150 e Q201–350)."),
      bloco("D.Adm", "Atos e poderes", "Atos: Thállius parte 1 e 2 (Q351–500). Cruza com Anki e poderes na semana."),
      bloco("D.Adm", "Agentes, LC 840 e controle", "Agentes públicos do DF (LC 840/2011). Controle e responsabilidade civil. Revisa direta/indireta."),
    ],
    consti: [
      bloco("D.Const", "Princípios fundamentais", "CF arts. 1º a 4º. República, Federação, objetivos. 15 itens certo/errado."),
      bloco("D.Const", "Organização do Estado e do DF", "União, Estados, Municípios e DF. Autonomia vs soberania. 15 itens."),
      bloco("D.Const", "Administração Pública na CF", "Art. 37 (LIMPE), servidores, §6º. Cruza com o D.Adm."),
      bloco("D.Const", "Educação na CF", "Arts. 205 a 214 — recorte SEDF. 12 itens + 1 esquema no papel."),
    ],
    pt: [
      bloco("Português", "Interpretação de texto", "Estilo Quadrix. 2 textos curtos + 12 itens. Inferência vs o que está escrito."),
      bloco("Português", "Reescrita de frases", "Quadrix pesa reescrita (~16%). 15 itens. Troca 3 frases sem mudar o sentido."),
      bloco("Português", "Morfologia e sintaxe", "Classe gramatical + análise sintática. 15 itens Quadrix."),
      bloco("Português", "Coesão e pontuação", "Pronomes, conectivos, vírgula. 12 itens + 1 parágrafo reescrito."),
    ],
    pt2: [
      bloco("Português", "Ortografia", "Acentuação e porquê. 15 itens Quadrix. Copia 10 palavras que você erra."),
      bloco("Português", "Concordância e regência", "Verbal e nominal. 15 itens. Reescreve 3 frases."),
      bloco("Português", "Crase e pontuação", "Regra da crase + vírgula. 15 itens."),
      bloco("Português", "Simulado de língua", "20 itens mistos Quadrix da semana, sem consulta. Só revisa o erro."),
    ],
    ti: [
      bloco("TI", "Windows e arquivos", "Quadrix: Windows, pastas, atalhos. 20 itens. Mexe no próprio PC: 5 atalhos de verdade."),
      bloco("TI", "Office e editores", "Word, Excel, PowerPoint (e o equivalente livre). 15 itens Quadrix."),
      bloco("TI", "Navegador, internet e malware", "Chrome/Edge, vírus, backup, e-mail. 15 itens. Lista 5 golpes comuns."),
      bloco("TI", "Redes básicas e serviços", "HTTP, DNS, IP, nuvem, Classroom/Docs (SEDF). 15 itens mistos."),
    ],
    redSab: [
      bloco("Redação", "Estrutura da dissertação", "Tema SEDF: o papel da Administração na vida do cidadão. 20–30 linhas."),
      bloco("Redação", "Tecnologia na escola", "Tema SEDF: tecnologia na escola pública. 1 argumento CF art. 205 ou 37 + 1 prático. 20–30 linhas."),
      bloco("Redação", "Educação pública", "Direito à educação. Art. 205 ou 206. 20–30 linhas."),
      bloco("Redação", "Simulado de discursiva", "40 min, um dos temas SEDF já feitos, sem consulta. Depois gramática."),
    ],
    redDom: [
      bloco("Redação", "Reescrita + revisão", "Reescreve o texto de sábado (corte 10%). 20 min de Anki de D.Adm."),
      bloco("Redação", "Conclusão", "Reescreve só o último parágrafo, com proposta para a escola/DF."),
      bloco("Redação", "Coesão", "Marca conectivos e troca 5. Lê em voz alta."),
      bloco("Redação", "Fechamento", "Lê os 4 textos SEDF e marca o melhor parágrafo. Anki das matérias da semana."),
    ],
  },
  pmdf: {
    adm: [
      bloco("D.Adm", "Fontes, conceito e objeto", "PMDF/Cebraspe. Tópico 1. Q1–50 no app. Cuidado com o certo/errado pegadinha."),
      bloco("D.Adm", "Atos e poderes", "Cebraspe ama atos. Começa nas Q351–500 (Thállius parte 1 e 2: conceito e classificações). Nulidade vs anulabilidade é bloco seguinte."),
      bloco("D.Adm", "Licitações (Lei 14.133)", "PMDF/Cebraspe. Herbert parte 1 (Q501–650) e parte 2 (Q651–750): objetivos, agente de contratação e planejamento. Dispensa fica na parte 4."),
      bloco("D.Adm", "Improbidade e responsabilidade", "Lei 8.429 (após 14.230) + responsabilidade civil do Estado. 12 itens."),
    ],
    consti: [
      bloco("D.Const", "Direitos e garantias fundamentais", "Art. 5º — o que mais cai na PMDF. 15 itens Cebraspe."),
      bloco("D.Const", "Defesa do Estado e da sociedade", "Arts. 136 a 144 (GLO, PM, segurança pública). 15 itens."),
      bloco("D.Const", "Organização do Estado", "União, Estados, DF, Municípios. 12 itens."),
      bloco("D.Const", "Organização dos Poderes", "PM DF: Q201–250 no app (Três Poderes / Legislativo). Cruza com o TCE-GO. Arts. 70–75 (TCs) não entram neste filtro."),
    ],
    pt: [
      bloco("Português", "Interpretação Cebraspe", "2 textos + 12 itens. O erro costuma estar no detalhe do enunciado."),
      bloco("Português", "Reescrita e equivalência", "Cebraspe: reescrita (~16%). 15 itens. Não inventa sentido."),
      bloco("Português", "Coesão e pontuação", "Conectivos + vírgula. 15 itens certo/errado."),
      bloco("Português", "Morfologia e semântica", "Classe da palavra + sentido no texto. 12 itens."),
    ],
    pt2: [
      bloco("Português", "Concordância Cebraspe", "15 itens. Sujeito oculto e coletivo."),
      bloco("Português", "Regência e crase", "15 itens. Marca o verbo que pede preposição."),
      bloco("Português", "Tipologia e gênero", "Narração vs dissertação. 12 itens."),
      bloco("Português", "Simulado Cebraspe", "20 itens mistos da semana, sem consulta."),
    ],
    ti: [
      bloco("TI", "Informática Cebraspe", "Conceitos de hardware, software, sistema operacional. 15 itens certo/errado."),
      bloco("TI", "Internet e navegação segura", "Browser, cookies, phishing. 15 itens. Estilo PMDF."),
      bloco("TI", "Segurança da informação", "Senha, malware, backup, LGPD no essencial. 15 itens."),
      bloco("TI", "Pacote office e nuvem", "Editor de texto, planilha, armazenamento. 12 itens."),
    ],
    redSab: [
      bloco("Redação", "Liberdade e segurança", "Tema PMDF: liberdade vs interesse público. Um parágrafo com art. 5º. 20–30 linhas."),
      bloco("Redação", "Direitos fundamentais", "Igualdade e Administração. Introdução com recorte claro. 20–30 linhas."),
      bloco("Redação", "Segurança pública", "Papel da polícia militar e da CF arts. 136–144. 20–30 linhas."),
      bloco("Redação", "Simulado PMDF", "40 min, tema surpresa das três redações. Depois gramática."),
    ],
    redDom: [
      bloco("Redação", "Reescrita", "Corta 10% do texto de sábado. 20 min de Anki de D.Adm."),
      bloco("Redação", "Conclusão forte", "Último parágrafo com proposta concreta (sem virar slogan)."),
      bloco("Redação", "Conectivos", "Troca 5 conectivos fracos. Lê em voz alta."),
      bloco("Redação", "Fechamento", "Lê os 4 textos PMDF. 30 min de revisão Adm + Const + PT."),
    ],
  },
  tcego: {
    adm: [
      bloco("D.Adm", "Fontes, conceito e objeto", "TCE-GO/FCC. Tópico 1. Q1–50 no app. Anota o que errar."),
      bloco("D.Adm", "Licitações (Lei 14.133)", "FCC do TCE. Herbert parte 1 (Q501–650) e parte 2 (Q651–750): art. 11, ciclo de vida, ETP/TR. Não fica só na 8.666."),
      bloco("D.Adm", "Serviços e contratos", "Serviços públicos + contratos administrativos. 15 itens FCC."),
      bloco("D.Adm", "Organização e controle", "Direta/indireta + controle (TCE). Tópicos 3 a 7 no app (Q101–150 e Q201–350). Cruza com arts. 70 a 75 da CF."),
    ],
    consti: [
      bloco("D.Const", "Poder Legislativo e TCs", "TCE-GO: Q201–300 no app. Tópico 5 (Poderes) também vale na PM DF. Tópico 6 (arts. 70–75 / TCs) é só TCE-GO."),
      bloco("D.Const", "Poder Judiciário", "Órgãos, garantias, súmula. 12 itens FCC."),
      bloco("D.Const", "Art. 5º e remédios", "Direitos individuais + habeas corpus, mandado de segurança. 15 itens."),
      bloco("D.Const", "Administração Pública na CF", "Arts. 37 a 43. Cruza com o D.Adm de controle."),
    ],
    pt: [
      bloco("Português", "Interpretação FCC", "FCC: interpretação pesa ~34%. 2 textos + 12 itens."),
      bloco("Português", "Reescrita e concordância", "Equivalência + concordância. 15 itens FCC."),
      bloco("Português", "Morfologia e clareza", "Classe gramatical + correção. 15 itens."),
      bloco("Português", "Pontuação e coesão", "Vírgula, conectivos. 12 itens + 1 parágrafo reescrito."),
    ],
    pt2: [
      bloco("Português", "Regência FCC", "Verbal e nominal. 15 itens."),
      bloco("Português", "Crase e pontuação", "15 itens. Mini-quadro da crase."),
      bloco("Português", "Vozes e reescrita", "Ativa/passiva. 12 itens."),
      bloco("Português", "Simulado FCC", "20 itens mistos da semana, sem consulta."),
    ],
    ti: [
      bloco("TI", "IA e sistemas agentivos", "TCE-GO 2026: maior n das específicas (9). LLM, prompt, RAG, MCP, alucinação, supervisionado/não/reforço. Não aprofunda modelo."),
      bloco("TI", "Banco de dados e SQL", "TCE-GO: 4 oficiais + o que já tem no app (Q201–300). SELECT, JOIN, PK/FK, ACID, 1FN–3FN."),
      bloco("TI", "Segurança e LGPD", "CIA, simétrica/assimétrica, hash, assinatura, OWASP no nome, Zero Trust. LGPD + Marco Civil (guarda de logs)."),
      bloco("TI", "Dev, nuvem e DevOps", "REST/JSON, Git, Scrum no vocabulário, IaaS/PaaS/SaaS, Docker × K8s, CI/CD. Rede só o raso (portas, TCP/IP)."),
    ],
    redSab: [
      bloco("Redação", "Controle e transparência", "Tema TCE: controle externo e interesse público. Cite um princípio da AP. 20–30 linhas."),
      bloco("Redação", "Administração e cidadão", "Papel da Administração na vida do cidadão. 20–30 linhas."),
      bloco("Redação", "Finanças e controle", "Responsabilidade na gestão de recurso público. 20–30 linhas."),
      bloco("Redação", "Simulado TCE-GO", "40 min, um dos temas de controle, sem consulta. Depois gramática."),
    ],
    redDom: [
      bloco("Redação", "Reescrita", "Corta 10% do sábado. 20 min de Anki de D.Adm."),
      bloco("Redação", "Parágrafo de intervenção", "Conclusão mais concreta. Revisa Const da quinta."),
      bloco("Redação", "Coesão", "Troca 5 conectivos. Revisa os erros da sexta."),
      bloco("Redação", "Fechamento", "Lê os 4 textos TCE. Anki das matérias da semana."),
    ],
  },
  cgu: {
    adm: [
      bloco("D.Adm", "Organização administrativa", "CGU/Cebraspe P1. Direta/indireta, desconcentração, agentes. Tópicos 3 a 7 no app (Q101–350). Cruza com ética pública."),
      bloco("D.Adm", "Atos e processo", "Atos: Thállius Q351–500. Lei 9.784 (impedimento/suspeição) cai na ética e nos complementares. Cebraspe certo/errado."),
      bloco("D.Adm", "Controle da Administração", "P2 da CGU é controle interno. Cruza com arts. 70–74 da CF (CGU no Executivo; TCU é externo)."),
      bloco("D.Adm", "Licitações (Lei 14.133)", "Não é núcleo do P1. Ajuda nas específicas de contratação de TI e no controle. Herbert Q501–750."),
    ],
    consti: [
      bloco("D.Const", "Princípios e República", "P1 CGU: fundamentos, objetivos, LIMPE e direitos. Tópicos 1 a 4 no app (Q1–200)."),
      bloco("D.Const", "Organização dos Poderes", "Democracia e controles recíprocos. Q201–250 no app. Cruza com PM DF e TCE-GO."),
      bloco("D.Const", "Administração Pública na CF", "Art. 37 e servidores. Cruza com o D.Adm da CGU."),
      bloco("D.Const", "Controle interno e TCU", "Arts. 70–74: CGU no Executivo, TCU no Congresso. Tópico 6 no app (Q251–300) também vale no TCE-GO."),
    ],
    pt: [
      bloco("Português", "Interpretação Cebraspe", "CGU não tem PT na objetiva. Treina para a discursiva P4: 2 textos + 12 itens certo/errado."),
      bloco("Português", "Reescrita e equivalência", "Cebraspe: reescrita (~16%). 15 itens. Não inventa sentido."),
      bloco("Português", "Coesão e pontuação", "Conectivos + vírgula. 15 itens certo/errado."),
      bloco("Português", "Morfologia e semântica", "Classe da palavra + sentido no texto. 12 itens. Serve a P4."),
    ],
    pt2: [
      bloco("Português", "Concordância Cebraspe", "15 itens. Sujeito oculto e coletivo. Discursiva cobra registro culto."),
      bloco("Português", "Regência e crase", "15 itens. Marca o verbo que pede preposição."),
      bloco("Português", "Tipologia e gênero", "Narração vs dissertação. 12 itens. P4 da CGU não é ENEM."),
      bloco("Português", "Simulado Cebraspe", "20 itens mistos da semana, sem consulta."),
    ],
    ti: [
      bloco("TI", "Redes, OSI e TCP/IP", "CGU infra (P3): OSI, TCP/IP, IPv6. Q101–200 no app (TCE-GO também cobra)."),
      bloco("TI", "Banco de dados e SQL", "CGU infra/dev: SQL, JOIN, transações. Q201–300 no app."),
      bloco("TI", "Segurança e criptografia", "CGU: CIA, zero trust, hash, certificado. Q301–400 no app. Cruza com TCE-GO."),
      bloco("TI", "Nuvem, Java e DevOps", "IaaS/PaaS/SaaS, Docker, Spring/REST, CI/CD. Recorte infra+dev. Sem bateria própria — usa o caderno TCE-GO e o extra do edital."),
    ],
    redSab: [
      bloco("Redação", "Questão de complementares", "CGU P4: até 30 linhas sobre controle interno, LAI ou integridade. 30 pts. Não é dissertação ENEM."),
      bloco("Redação", "Situação-problema de TI", "Caso de infra ou dev na CGU: evidência, risco, encaminhamento. 70 pts."),
      bloco("Redação", "Controle e transparência", "LAI + controle interno. Cite um princípio da AP. Até 30 linhas."),
      bloco("Redação", "Simulado CGU", "40 min, uma das duas peças (complementares OU caso de TI). Depois gramática."),
    ],
    redDom: [
      bloco("Redação", "Reescrita", "Corta 10% do sábado. 20 min de Anki de D.Adm."),
      bloco("Redação", "Parágrafo de encaminhamento", "No caso de TI: o que a CGU faria com aquela evidência. Revisa Const da quinta."),
      bloco("Redação", "Coesão", "Troca 5 conectivos. Revisa os erros da sexta."),
      bloco("Redação", "Fechamento", "Lê os 4 textos CGU. Anki das matérias da semana."),
    ],
  },
  sesodonto: {
    odonto: [
      bloco("Odontologia", "Dentística e cárie", "SES-DF / IBFC 2022. Diagnóstico de cárie, quando restaurar, ART e colagem de fragmento. Faz um mapa no papel."),
      bloco("Odontologia", "Endodontia", "Biologia pulpar, pulpite, abscesso e drenagem. 1 esquema de urgência endodôntica."),
      bloco("Odontologia", "Periodontia", "Classificação, etiologia e relação com doença sistêmica. Revisa o quadro clínico no caderno."),
      bloco("Odontologia", "Cirurgia e urgências", "Exodontia, dente impactado, infecção bucomaxilofacial e avaliação pré/pós-operatória."),
    ],
    sus: [
      bloco("SUS", "Princípios e diretrizes", "SUS: universalidade, integralidade, equidade. CF arts. 196–200. Escreve 5 frases certas."),
      bloco("SUS", "Leis 8.080 e 8.142", "Diretrizes da 8.080 e controle social da 8.142. Cruza com a Portaria 77/2017 do DF."),
      bloco("SUS", "Decreto 7.508 e redes", "Região de saúde, RAS e relacão hierárquica. Liga no mapa da SES-DF."),
      bloco("SUS", "Atenção primária no DF", "PNAB + Portaria 77/2017 (APS do DF). O que é equipe e território."),
    ],
    saudecol: [
      bloco("Saúde coletiva", "Saúde bucal na ESF", "CEO, eSB e saúde bucal na atenção básica. Recorte SES-DF 2022."),
      bloco("Saúde coletiva", "Vigilância e indicadores", "Indicadores de saúde bucal, epidemiologia da cárie e periodontal."),
      bloco("Saúde coletiva", "Regulação e atenção secundária", "Portarias 773/2018 e 1.388/2018 do DF: ambulatório e regulação."),
      bloco("Saúde coletiva", "Paciente especial e criança", "Manejo infantil, ART, aleitamento e paciente com necessidade especial."),
    ],
    etica: [
      bloco("Ética e biossegurança", "Código de Ética CFO", "Deveres, publicidade e sigilo. 1 quadro de o que a banca cobra."),
      bloco("Ética e biossegurança", "Biossegurança", "PPE, descarte, desinfecção e esterilização no consultório público."),
      bloco("Ética e biossegurança", "Anestesia e farmacologia", "Anestésicos locais, interações e técnicas. Urgência com paciente mediado."),
      bloco("Ética e biossegurança", "Radiologia e diagnóstico", "Técnicas intra e extraorais + câncer de boca: classificação e encaminhamento."),
    ],
    odonto2: [
      bloco("Odontologia", "Odontopediatria", "Anestesia na criança, dente decíduo e crescimento/desenvolvimento."),
      bloco("Odontologia", "Patologia e semiologia", "Lesões de mucosa, manifestações sistêmicas, biópsia e diagnóstico diferencial."),
      bloco("Odontologia", "Radiologia", "Formação da imagem, periapical, panorâmica e proteção radiológica."),
      bloco("Odontologia", "Simulado de específicos", "Revisa os 3 temas da semana. Sem conteúdo novo. Erro vai para o caderno."),
    ],
    revisao: [
      bloco("Odontologia", "Revisão de específicos", "Anki/caderno dos tópicos da semana. Sem matéria nova."),
      bloco("Odontologia", "Revisão de urgência", "Fluxo de urgência: dor, abscesso, trauma. 20 min de esquema."),
      bloco("Odontologia", "Revisão de clínica", "Dentística + endo + perio no mesmo mapa."),
      bloco("Odontologia", "Fechamento da semana", "Lista o que ainda não fechou. Cruza com SUS da terça."),
    ],
    revisao2: [
      bloco("SUS", "Revisão de SUS", "Relê princípios e 8.080/8.142. 20 min. Sem conteúdo novo."),
      bloco("Saúde coletiva", "Revisão ESF", "eSB, CEO e APS do DF. Cruza com a Portaria 77."),
      bloco("Ética e biossegurança", "Revisão ética", "CFO + biossegurança. 15 min de caderno."),
      bloco("Odontologia", "Fechamento", "Passa os específicos da semana e marca o buraco para segunda."),
    ],
  },
  sedfGeraisAmanda: {
    pt: [
      bloco("Português", "SEDF gerais · interpretação", "Só gerais. 2 textos + 12 itens Quadrix. Sem específico de cargo."),
      bloco("Português", "SEDF gerais · reescrita", "Reescrita e equivalência. 15 itens. Não abre edital de Analista."),
      bloco("Português", "SEDF gerais · morfologia", "Classe gramatical + sintaxe. 15 itens."),
      bloco("Português", "SEDF gerais · coesão", "Pronomes, conectivos, vírgula. 12 itens."),
    ],
    adm: [
      bloco("D.Adm", "SEDF gerais · conceito", "Fontes e princípios. Q1–50 no app. Sem licitação pesada."),
      bloco("D.Adm", "SEDF gerais · organização", "Direta, indireta, desconcentração. Tópicos 3 a 7 no app."),
      bloco("D.Adm", "SEDF gerais · atos", "Atos administrativos no raso. Q351–500. Sem específico de Monitor/Analista."),
      bloco("D.Adm", "SEDF gerais · LC 840", "Agentes e LC 840/2011. Controle no essencial."),
    ],
    consti: [
      bloco("D.Const", "SEDF gerais · princípios", "CF arts. 1º a 4º. Não é magistério."),
      bloco("D.Const", "SEDF gerais · DF e LODF", "Organização do DF e LODF no raso."),
      bloco("D.Const", "SEDF gerais · art. 37", "LIMPE e servidores. Cruza com D.Adm."),
      bloco("D.Const", "SEDF gerais · revisão CF", "Relê 1º–4º, 37 e LODF. Educação na CF fica para se o edital pedir."),
    ],
    sab: [
      bloco("Português", "SEDF gerais · sábado", "Gramática da semana + dissertação curta de atualidades (15–20 linhas). Sem tema pedagógico."),
      bloco("Português", "SEDF gerais · sábado", "Concordância/regência. 15 itens. Se sobrar tempo, 1 parágrafo de atualidades."),
      bloco("Português", "SEDF gerais · sábado", "Crase e pontuação. 15 itens. Sem específico de cargo."),
      bloco("Português", "SEDF gerais · sábado", "Simulado raso de gerais (PT + 5 de D.Adm). Sem conteúdo novo de odonto."),
    ],
  },
  cguAmanda: {
    p3aud: [
      bloco("Auditoria", "Ciclo do trabalho", "P3 CGU. Meta: 200 itens C/E Cebraspe de planejamento, escopo, critério e evidência. Sem consulta no bloco. Erro vai para o caderno."),
      bloco("Auditoria", "Avaliação e consultoria", "P3. Meta: 200 itens C/E: avaliação × consultoria × apuração. Distinção de papéis da SFC."),
      bloco("Auditoria", "Testes e amostragem", "P3. Meta: 200 itens C/E: testes de controle, substantivos, amostragem e achado (critério/condição/causa/efeito)."),
      bloco("Auditoria", "Achado e papéis de trabalho", "P3. Meta: 200 itens C/E: suficiência da evidência, trilha de revisão e recomendação."),
      bloco("Auditoria", "Auditoria de dados", "P3. Meta: 200 itens C/E: qualidade de dados, rastreabilidade e limite da IA como evidência."),
      bloco("Auditoria", "Comunicação e monitoramento", "P3. Meta: 200 itens C/E: relatório, plano de ação, benefício e qualidade da atividade."),
      bloco("Auditoria", "Três linhas e independência", "P3. Meta: 200 itens C/E: independência, objetividade, ceticismo e modelo das três linhas."),
      bloco("Auditoria", "Simulado de auditoria", "P3. Meta: 200 itens mistos de auditoria governamental, sem teoria nova."),
      bloco("Auditoria", "Revisão de auditoria", "Semana da prova. Meta: 200 itens só dos erros de auditoria. Sem conteúdo novo."),
    ],
    p1: [
      bloco("D.Adm", "Organização administrativa", "P1 CGU. Meta: 200 itens C/E: direta/indireta, desconcentração, agentes. Fecha a bateria no app e completa no TEC."),
      bloco("D.Const", "Princípios e art. 37", "P1. Meta: 200 itens C/E: fundamentos, LIMPE e Administração na CF. Q1–200 no app + TEC Cebraspe."),
      bloco("Ética pública", "Conflito de interesses", "P1. Meta: 200 itens C/E: Lei 12.813 e deveres. 9.784 (impedimento/suspeição) no mesmo bloco."),
      bloco("D.Const", "Poderes e controle", "P1. Meta: 200 itens C/E: Poderes + arts. 70–74 (CGU no Executivo, TCU no Congresso). Q201–300 no app."),
      bloco("D.Adm", "Atos e processo", "P1. Meta: 200 itens C/E: atos (Q351–500 no app) + 9.784. Cebraspe certo/errado."),
      bloco("Ética pública", "Deveres e assédio", "P1. Meta: 200 itens C/E: imparcialidade, assédio, discriminação e código da CGU."),
      bloco("D.Adm", "Políticas e planejamento", "P1. Meta: 200 itens C/E: problema público, PPA/LDO/LOA no raso (o orçamento pesado é P3)."),
      bloco("D.Const", "Direitos fundamentais", "P1. Meta: 200 itens C/E art. 5º e devido processo — só o que amarra ética e controle."),
      bloco("D.Adm", "Revisão de P1", "Semana da prova. Meta: 200 itens mistos de organização, CF e ética. Sem conteúdo novo."),
    ],
    p3orc: [
      bloco("Orçamento", "PPA, LDO e LOA", "P3. Meta: 200 itens C/E de planejamento orçamentário. Cruza com o raso do P1."),
      bloco("Finanças públicas", "Receita, despesa e LRF", "P3. Meta: 200 itens C/E: empenho, liquidação, pagamento, restos a pagar e responsabilidade fiscal."),
      bloco("Contabilidade pública", "Balanços e MCASP", "P3. Meta: 200 itens C/E: BP, BF, DVP e leitura de notas para o controle."),
      bloco("Orçamento", "Execução e créditos", "P3. Meta: 200 itens C/E: créditos, contingenciamento, Conta Única e programação financeira."),
      bloco("Finanças públicas", "Déficit e dívida", "P3. Meta: 200 itens C/E: resultado primário/nominal, riscos e sustentabilidade."),
      bloco("Contabilidade pública", "Custos e estatais", "P3. Meta: 200 itens C/E: custos, MIC e leitura societária de estatais no raso."),
      bloco("Orçamento", "Simulado de AFO", "P3. Meta: 200 itens mistos de orçamento, LRF e contabilidade. Sem teoria nova."),
      bloco("Finanças públicas", "Federalismo fiscal", "P3. Meta: 200 itens C/E: funções do Estado, tributação e estatais no controle."),
      bloco("Orçamento", "Revisão de AFO", "Semana da prova. Meta: 200 itens só dos erros de orçamento/contabilidade."),
    ],
    p2: [
      bloco("Controle interno", "CGU × TCU", "P2. Meta: 200 itens C/E: controle interno, externo e social. Corte do P2 é 12/40 — não zera."),
      bloco("Auditoria", "Fundamentos P2", "P2. Meta: 200 itens C/E: avaliação, consultoria, apuração e ciclo do trabalho (versão introdutória)."),
      bloco("Controle interno", "LAI e ouvidoria", "P2. Meta: 200 itens C/E: transparência ativa/passiva, LAI × LGPD e ouvidoria."),
      bloco("Controle interno", "Governança e riscos", "P2. Meta: 200 itens C/E: governança, risco, controle e integridade pública/privada."),
      bloco("Controle interno", "Responsabilização", "P2. Meta: 200 itens C/E: PAD, PAR, leniência e distinção achado × imputação — introdutório."),
      bloco("Controle interno", "Evidências e IA", "P2. Meta: 200 itens C/E: dado × evidência, viés e uso responsável de IA. Não aprofunda modelo."),
      bloco("Controle interno", "Simulado de P2", "P2. Meta: 200 itens mistos de controle, LAI e fundamentos de auditoria."),
      bloco("Controle interno", "Integração da CGU", "P2. Meta: 200 itens C/E: ouvidoria como insumo de risco, correição e compartilhamento lícito."),
      bloco("Controle interno", "Revisão de P2", "Semana da prova. Meta: 200 itens só dos erros de P2. Sem conteúdo novo."),
    ],
    p3int: [
      bloco("Licitações", "Auditoria de contratações", "P3. Meta: 200 itens C/E: 14.133 no ângulo de auditoria (ETP, TR, direcionamento, sobrepreço). Q501–750 no app + TEC."),
      bloco("Auditoria", "Integridade e LAI aplicadas", "P3. Meta: 200 itens C/E: programa de integridade, LAI aplicada ao controle e proteção do denunciante."),
      bloco("Licitações", "Execução contratual", "P3. Meta: 200 itens C/E: medição, fiscalização, reequilíbrio e evidência de quantidade/preço."),
      bloco("Auditoria", "Responsabilização aplicada", "P3. Meta: 200 itens C/E: admissibilidade, prova, PAD/PAR e acordo de leniência no caso concreto."),
      bloco("Licitações", "Transferências e parcerias", "P3. Meta: 200 itens C/E: convênio, plano de trabalho, prestação de contas e dano."),
      bloco("Auditoria", "Transparência e dados abertos", "P3. Meta: 200 itens C/E: Portal da Transparência, dados abertos e risco de reidentificação."),
      bloco("Licitações", "Simulado de contratações", "P3. Meta: 200 itens mistos de 14.133 e auditoria de contratos. Sem teoria nova."),
      bloco("Auditoria", "Simulado de integridade", "P3. Meta: 200 itens mistos de integridade, LAI e responsabilização."),
      bloco("Licitações", "Revisão de contratações", "Semana da prova. Meta: 200 itens só dos erros de contratações/integridade."),
    ],
    redSab: [
      bloco("Redação", "Complementares (30 pts)", "P4. Até 30 linhas: controle interno, LAI ou integridade. 40 min. Depois 150 itens dos erros da semana para fechar a meta."),
      bloco("Redação", "Caso de auditoria (70 pts)", "P4. Situação-problema: evidência, achado, encaminhamento da CGU. Não é dissertação ENEM. Depois 150 itens de P3."),
      bloco("Redação", "Complementares — LAI", "P4. Até 30 linhas: acesso à informação no Executivo. Cite LAI ou art. 37. Depois 150 itens de P2."),
      bloco("Redação", "Caso — contratação", "P4. Caso de auditoria de licitação: risco, evidência, o que a CGU faria. Depois 150 itens de 14.133."),
      bloco("Redação", "Complementares — controle", "P4. Até 30 linhas: CGU × TCU. Depois 150 itens de arts. 70–74."),
      bloco("Redação", "Caso — orçamento", "P4. Caso de execução orçamentária irregular. Depois 150 itens de AFO."),
      bloco("Redação", "Duas peças (treino)", "P4. 1 complementares (30 linhas) + início do caso de auditoria. Se não caber, o caso fica no domingo. Depois 150 itens de erro."),
      bloco("Redação", "Simulado P4", "P4. 3h30 no relógio: as duas questões. Gramática no fim. Meta de 200 itens fica para o domingo."),
      bloco("Redação", "Releitura P4", "Véspera. Relê os 8 textos. Não escreve peça nova. 200 itens só de erro da objetiva."),
    ],
    sim: [
      bloco("Auditoria", "Simulado P3", "Domingo. Meta: 200 itens mistos de auditoria (P3). Sem consulta. Só revisa o erro."),
      bloco("D.Adm", "Simulado P1", "Domingo. Meta: 200 itens mistos de P1 (adm + CF + ética). Sem consulta."),
      bloco("Controle interno", "Simulado P2", "Domingo. Meta: 200 itens mistos de P2. Corte mental: 12/40."),
      bloco("Auditoria", "Simulado P1+P2+P3", "Domingo. 170 oficiais (40+40+90) + 30 de erro = 200. Sem consulta."),
      bloco("Orçamento", "Simulado AFO + auditoria", "Domingo. Meta: 200 itens mistos P3 orçamento e auditoria."),
      bloco("Licitações", "Simulado contratos + integridade", "Domingo. Meta: 200 itens mistos P3 contratações e integridade."),
      bloco("Auditoria", "Simulado geral", "Domingo. Meta: 200 itens mistos do recorte inteiro. Sem teoria nova."),
      bloco("Auditoria", "Simulado de prova", "Domingo. 170 oficiais no ritmo Cebraspe + 30 de erro. Cronometra P1/P2/P3."),
      bloco("Auditoria", "Fechamento", "Último domingo antes da prova. 200 itens só de erro. Sem matéria nova. Prova amanhã (13/12)."),
    ],
  },
};

function semanalAmandaFoco(semana) {
  const s = Math.min(semana, 3);
  const od = CICLOS.sesodonto;
  const g = CICLOS.sedfGeraisAmanda;
  const quinta = [g.pt[s], g.adm[s], g.consti[s], g.adm[s]][s];
  return {
    1: od.odonto[s],
    2: od.sus[s],
    3: od.saudecol[s],
    4: quinta,
    5: od.odonto2[s],
    6: g.sab[s],
    0: od.revisao[s],
  };
}

function semanalPessoa(pessoa, concurso, semana) {
  if (pessoa === "amanda" && concurso === "cgu") {
    const c = CICLOS.cguAmanda;
    const s = Math.min(semana, (c.p3aud.length || 1) - 1);
    return {
      1: c.p3aud[s],
      2: c.p1[s],
      3: c.p3orc[s],
      4: c.p2[s],
      5: c.p3int[s],
      6: c.redSab[s],
      0: c.sim[s],
    };
  }
  const c = CICLOS[normalizarConcurso(concurso, pessoa)] || CICLOS.sedf;
  const s = Math.min(semana, 3);
  if (pessoa === "amanda" && concurso === "sesodonto") {
    return {
      1: c.odonto[s],
      2: c.sus[s],
      3: c.saudecol[s],
      4: c.etica[s],
      5: c.odonto2[s],
      6: c.revisao[s],
      0: c.revisao2[s],
    };
  }
  const admQ = {
    materia: "D.Adm",
    titulo: `${c.adm[s].titulo} — questões`,
    fazer: "Fecha a bateria do tópico no app e refaz só os erros. 20 min de Anki no fim.",
  };
  const constQ = {
    materia: "D.Const",
    titulo: `${c.consti[s].titulo} — questões`,
    fazer: "20 itens certo/errado do tema, sem teoria nova. Erro vai para o caderno.",
  };
  if (pessoa === "amanda") {
    const g = CICLOS.sedfGeraisAmanda;
    return {
      1: g.adm[s],
      2: g.pt[s],
      3: g.consti[s],
      4: g.adm[s],
      5: g.pt[s],
      6: g.sab[s],
      0: bloco("Português", "SEDF gerais · revisão", "Só erros de PT/D.Adm/CF. Sem específico de cargo. Odonto no plano com os dois concursos marcados."),
    };
  }
  return {
    1: c.adm[s],
    2: c.pt[s],
    3: admQ,
    4: c.consti[s],
    5: c.ti[s],
    6: c.redSab[s],
    0: c.redDom[s],
  };
}

const HORAS_OPCOES = [1, 2, 3, 4];

function normalizarHoras(n) {
  const h = Number(n);
  if (h <= 1) return 1;
  if (h <= 2) return 2;
  if (h <= 3) return 3;
  return 4;
}

function cargaPadrao() {
  return { dia: 2, fim: 2 };
}

function normalizarCarga(carga) {
  const base = cargaPadrao();
  const c = carga && typeof carga === "object" ? carga : {};
  return {
    dia: normalizarHoras(c.dia ?? c.horas ?? base.dia),
    fim: normalizarHoras(c.fim ?? c.horas ?? base.fim),
  };
}

function fatorCarga(horas) {
  if (horas <= 1) return 0.4;
  if (horas <= 2) return 0.7;
  return 1;
}

function escalaNum(n, fator, min) {
  return Math.max(min, Math.round(Number(n) * fator));
}

function rotuloHoras(horas) {
  return {
    1: "1h · versão curta",
    2: "2h · dia típico",
    3: "3h · plano cheio",
    4: "4h · cheio + revisão",
  }[horas];
}

function dicaCarga(carga) {
  const c = normalizarCarga(carga);
  const partes = [];
  if (c.dia === 1) partes.push("Na semana o dia fica curto: menos questão e aula mais objetiva.");
  else if (c.dia === 2) partes.push("Na semana cabe teoria + um bloco de questões.");
  else if (c.dia === 3) partes.push("Na semana o plano vai cheio, no ritmo em que o mês 1 foi montado.");
  else partes.push("Na semana entra o plano cheio e ainda revisão dos erros.");
  if (c.fim === 1) partes.push("No fim de semana a redação vira rascunho curto.");
  else if (c.fim === 2) partes.push("No fim de semana dá para escrever um texto enxuto.");
  else if (c.fim === 3) partes.push("No fim de semana a dissertação fica no tamanho de prova.");
  else partes.push("No fim de semana sobra tempo para passar o texto a limpo.");
  return partes.join(" ");
}

function adaptarFazer(fazer, horas, materia) {
  const h = normalizarHoras(horas);
  const f = fatorCarga(h);
  let t = String(fazer || "");
  t = t.replace(/Q(\d+)[–-](\d+)/g, (_, a, b) => {
    const de = Number(a);
    const ate = Number(b);
    const n = Math.max(8, Math.round((ate - de + 1) * f));
    return `Q${de}–${de + n - 1}`;
  });
  t = t.replace(/(\d+)–(\d+) linhas/g, (_, a, b) => {
    return `${escalaNum(a, f, 8)}–${escalaNum(b, f, 12)} linhas`;
  });
  t = t.replace(/(\d+) itens/g, (_, n) => {
    if (Number(n) >= 100) return `${n} itens`;
    return `${escalaNum(n, f, 6)} itens`;
  });
  t = t.replace(/(\d+) textos?( curtos?)?/g, (_, n, curtos) => {
    const x = h <= 1 ? 1 : Number(n);
    if (x === 1) return curtos ? "1 texto curto" : "1 texto";
    return `${x} textos${curtos ? " curtos" : ""}`;
  });
  t = t.replace(/(\d+) min/g, (_, n) => `${escalaNum(n, f, 10)} min`);
  t = t.replace(/(\d+) frases/g, (_, n) => `${escalaNum(n, f, 2)} frases`);
  t = t.replace(/(\d+) palavras/g, (_, n) => `${escalaNum(n, f, 5)} palavras`);
  t = t.replace(/(\d+) conectivos/g, (_, n) => `${escalaNum(n, f, 2)} conectivos`);
  if (h === 4) {
    if (String(materia || "").startsWith("Redação")) {
      if (!/limpo/i.test(t)) t += " Com 4h: passa o texto a limpo e corrige gramática no fim.";
    } else if (/anki/i.test(t)) {
      t += " Com 4h: relê o trecho da teoria que você marcou e refaz só o que errou.";
    } else {
      t += " Com 4h: 20 min de Anki só dos erros e relê o pedaço da teoria que você marcou.";
    }
  }
  return t;
}

function horasDoTurno(data, carga) {
  const c = normalizarCarga(carga);
  const wd = data.getDay();
  return wd === 0 || wd === 6 ? c.fim : c.dia;
}

const REVISAO_PASSOS = [
  { apos: 1, etiqueta: "24h" },
  { apos: 3, etiqueta: "3 dias" },
  { apos: 7, etiqueta: "7 dias" },
  { apos: 15, etiqueta: "15 dias" },
];

function tituloBase(titulo) {
  return String(titulo || "")
    .replace(/\s+—\s+questões$/i, "")
    .trim();
}

function maxRevisoes(horas) {
  const h = normalizarHoras(horas);
  if (h <= 1) return 1;
  if (h <= 3) return 2;
  return 3;
}

function minutosRevisao(horas, qtd) {
  const h = normalizarHoras(horas);
  const total = { 1: 10, 2: 16, 3: 22, 4: 30 }[h];
  const tetoUm = { 1: 10, 2: 12, 3: 15, 4: 20 }[h];
  const n = Math.max(1, qtd);
  return Math.max(6, Math.min(tetoUm, Math.round(total / n)));
}

function textoRevisao(origem, minutos) {
  const chave = materiaChave(origem.materia);
  if (chave === "red") {
    return `${minutos} min. Relê o texto e corta uma frase fraca.`;
  }
  return `${minutos} min de Anki e erros. Sem conteúdo novo.`;
}

function anexarRevisoes(dias) {
  return dias.map((dia) => {
    const vistos = new Set();
    const candidatos = [];
    REVISAO_PASSOS.forEach((passo) => {
      const origem = dias[dia.i - passo.apos];
      if (!origem) return;
      const chave = materiaChave(origem.materia);
      const baseOrigem = tituloBase(origem.titulo);
      const baseHoje = tituloBase(dia.titulo);
      if (chave === materiaChave(dia.materia) && baseOrigem === baseHoje) return;
      if (passo.apos === 1 && chave === "red" && materiaChave(dia.materia) === "red") return;
      if (vistos.has(chave)) return;
      vistos.add(chave);
      candidatos.push({ origem, passo, chave });
    });
    const teto = maxRevisoes(dia.horas);
    const escolhidas = candidatos.slice(0, teto);
    const min = escolhidas.length ? minutosRevisao(dia.horas, escolhidas.length) : 0;
    const revisoes = escolhidas.map(({ origem, passo, chave }) => ({
      iso: origem.iso,
      materia: origem.materia,
      titulo: tituloBase(origem.titulo),
      etiqueta: passo.etiqueta,
      apos: passo.apos,
      minutos: min,
      chave,
      fazer: textoRevisao(origem, min),
    }));
    return { ...dia, revisoes };
  });
}

function fundirBlocosDoDia(pessoa, concursos, semana, weekday) {
  const ids = listaConcursos(concursos, pessoa);
  if (pessoa === "amanda" && ids.includes("sesodonto") && ids.includes("sedf") && !ids.includes("cgu")) {
    const item = semanalAmandaFoco(semana)[weekday];
    return { ...item, concurso: materiaChave(item.materia) === "pt" || materiaChave(item.materia) === "adm" || materiaChave(item.materia) === "const" ? "sedf" : "sesodonto" };
  }
  const blocos = ids.map((id) => {
    const mapa = semanalPessoa(pessoa, id, semana);
    return { ...mapa[weekday], concurso: id };
  });
  const base = blocos[0];
  if (!base) return { materia: "Estudo", titulo: "Plano", fazer: "" };
  if (blocos.length === 1) return base;
  const nomes = nomesConcursos(ids, pessoa);
  const titulos = [...new Set(blocos.map((b) => b.titulo))];
  const materias = [...new Set(blocos.map((b) => b.materia))];
  const fazer = blocos
    .map((b) => `${CONCURSOS[b.concurso].nome}: ${b.fazer}`)
    .join(" Também — ");
  return {
    materia: materias.length === 1 ? materias[0] : materias.join(" + "),
    titulo: titulos.length === 1 ? titulos[0] : titulos.join(" · "),
    fazer: `Marcou ${nomes}. ${fazer}`,
  };
}

function diasDoPlano(kind, carga, concurso) {
  const pessoa = normalizarPessoa(kind);
  const concursos = listaConcursos(concurso, pessoa);
  const janela = janelaDoPlano(pessoa, concursos);
  const out = [];
  for (let i = 0; i < janela.dias; i += 1) {
    const d = dataDoPlano(i, janela.inicio);
    const semana = Math.min(Math.floor(i / 7), janela.semanaMax);
    const bloco = fundirBlocosDoDia(pessoa, concursos, semana, d.getDay());
    const horas = horasDoTurno(d, carga);
    out.push({
      i,
      iso: isoData(d),
      data: d,
      semana: semana + 1,
      concurso: concursos[0],
      concursos,
      ...bloco,
      horas,
      carga: rotuloHoras(horas),
      fazer: adaptarFazer(bloco.fazer, horas, bloco.materia),
    });
  }
  return anexarRevisoes(out);
}

function hojeIso() {
  const n = new Date();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, "0");
  const day = String(n.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const MESES_PT = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

function materiaChave(materia) {
  const m = String(materia || "").toLowerCase();
  if (m.startsWith("d.adm") || m.includes("administrativo")) return "adm";
  if (m.startsWith("d.const") || m.includes("constitucional")) return "const";
  if (m.startsWith("portugu")) return "pt";
  if (m === "ti" || m.startsWith("ti ")) return "ti";
  if (m.startsWith("reda")) return "red";
  if (m.startsWith("estudo de caso") || m.includes("estudo de caso")) return "caso";
  if (m === "prova" || m.startsWith("prova")) return "prova";
  if (m.includes("inglês") || m.includes("ingles")) return "ing";
  if (m.includes("legislação educacional") || m.includes("legislacao educacional")) return "legedu";
  if (m.includes("distrito federal") || m === "df") return "df";
  if (m.includes("odonto") || m.includes("dent")) return "odonto";
  if (m.startsWith("sus") || m.includes("saúde coletiva") || m.includes("saude coletiva") || m.includes("saúde pública") || m.includes("saude publica")) return "sus";
  if (m.includes("ética") || m.includes("etica") || m.includes("biosseguran")) return "etica";
  if (m.includes("auditor")) return "aud";
  if (m.includes("orçam") || m.includes("contabil")) return "orc";
  if (m.includes("financ")) return "fin";
  if (m.includes("licita") || m.includes("contrata")) return "lic";
  if (m.includes("controle")) return "controle";
  return "out";
}

function materiaCurta(materia) {
  const map = {
    adm: "Adm",
    const: "Const",
    pt: "PT",
    ti: "TI",
    red: "Red",
    odonto: "Odonto",
    sus: "SUS",
    etica: "Ética",
    aud: "Aud",
    orc: "Orçam",
    fin: "Fin",
    lic: "Lic",
    controle: "Ctrl",
    df: "DF",
    legedu: "LDB",
    ing: "Ing",
    caso: "Caso",
    prova: "Prova",
  };
  return map[materiaChave(materia)] || String(materia || "").slice(0, 4);
}

function mesesDoCalendario(dias) {
  const seen = [];
  const keys = new Set();
  dias.forEach((d) => {
    const ano = d.data.getFullYear();
    const mes = d.data.getMonth();
    const key = `${ano}-${mes}`;
    if (keys.has(key)) return;
    keys.add(key);
    seen.push({ ano, mes, nome: `${MESES_PT[mes]} ${ano}` });
  });
  return seen;
}

function celulasDoMes(ano, mes, porIso) {
  const first = new Date(ano, mes, 1, 12);
  const lastDay = new Date(ano, mes + 1, 0).getDate();
  const pad = (first.getDay() + 6) % 7;
  const cells = [];
  for (let i = 0; i < pad; i += 1) cells.push({ vazio: true });
  for (let day = 1; day <= lastDay; day += 1) {
    const dt = new Date(ano, mes, day, 12);
    const iso = isoData(dt);
    cells.push({
      vazio: false,
      day,
      iso,
      item: porIso.get(iso) || null,
    });
  }
  return cells;
}

window.CNAPROVADO_PLANOS = {
  PLANOS,
  CONCURSOS,
  CONCURSOS_ORDEM,
  CONCURSOS_GABRIEL,
  CONCURSOS_GABRIEL_SES_SEDF,
  CONCURSOS_AMANDA,
  janelaDoPlano,
  dataDoPlano,
  horasDoTurno,
  anexarRevisoes,
  BLOCOS_PROVA,
  BLOCO_TITULO,
  materiaParaApp,
  materiaDoApp,
  cargoDoConcurso,
  gruposDoConcurso,
  blocoProvaDoConcurso,
  mapaProva,
  blocoDaMateria,
  EMAIL_GABRIEL,
  HORAS_OPCOES,
  REVISAO_PASSOS,
  diasDoPlano,
  hojeIso,
  isoData,
  materiaChave,
  materiaCurta,
  mesesDoCalendario,
  celulasDoMes,
  normalizarHoras,
  normalizarCarga,
  normalizarConcurso,
  listaConcursos,
  chaveConcursos,
  nomesConcursos,
  concursosDaPessoa,
  concursosPadrao,
  normalizarPessoa,
  metaPlano,
  cargaPadrao,
  rotuloHoras,
  dicaCarga,
  adaptarFazer,
};
