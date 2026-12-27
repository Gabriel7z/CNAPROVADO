/* Plano do Gabriel: SES-DF Analista de Sistemas + SEDF TI Suporte Técnico.
   Só entra quando o e-mail da conta é o do Gabriel. Amanda e os outros usuários
   continuam no recorte antigo. */

const SES_SEDF_INICIO = "2026-12-27";
const SES_SEDF_FIM = "2027-08-22";
const SES_SEDF_PROVA_SES = "2027-05-02";
const SES_SEDF_PROVA_SEDF = "2027-06-06";
const SES_SEDF_CASO_SEDF = "2027-08-22";
const SES_SEDF_CONCURSOS = ["sesdf", "sedf"];

const SES_SEDF_FASES = [
  {
    id: "base",
    nome: "Fase 1 · base comum",
    de: "2026-12-27",
    ate: "2027-01-25",
    lead: "Português, TI comum aos dois editais e o jeito certo/errado. Noite de semana curta; fim de semana mais longo.",
  },
  {
    id: "inscricoes",
    nome: "Fase 2 · específicos e inscrições",
    de: "2027-01-26",
    ate: "2027-03-09",
    lead: "SEDF abre inscrição em 26/01. SES-DF abre em 17/02. Específicos de cada cargo, sem largar o TI comum.",
  },
  {
    id: "reta-ses",
    nome: "Fase 3 · reta SES-DF",
    de: "2027-03-10",
    ate: "2027-05-02",
    lead: "Cebraspe: 50 gerais + 70 específicos, desconto por erro, discursiva de até 30 linhas. Prova em 02/05, à tarde.",
  },
  {
    id: "reta-sedf",
    nome: "Fase 4 · reta SEDF objetiva",
    de: "2027-05-03",
    ate: "2027-06-06",
    lead: "Quadrix: 30 básicos + 40 complementares + 50 específicos. Prova objetiva em 06/06, de manhã.",
  },
  {
    id: "discursivas",
    nome: "Fase 5 · redação e estudo de caso",
    de: "2027-06-07",
    ate: "2027-08-22",
    lead: "Se passar na objetiva, o Gestor faz redação e estudo de caso em 22/08, à tarde. Esta fase cobre essa etapa.",
  },
];

const BLOCOS_SES_DF = {
  prova:
    "Edital nº 1 – SES/DF, de 15/12/2026, banca Cebraspe. Cargo 2: Especialista em Saúde – Analista de Sistemas. 10 vagas imediatas + 50 CR. Objetiva: 50 gerais + 70 específicos, itens certo ou errado, +1 / −1 / 0. Discursiva: texto dissertativo de até 30 linhas, 30 pontos. Provas em 02/05/2027, à tarde, em Brasília, 4h30. Inscrição: 17/02 a 09/03/2027.",
  grupos: [
    {
      id: "gerais",
      lead: "Conhecimentos gerais do item 17.2.2, comuns a todos os cargos. Atualidades entra só na discursiva.",
      itens: [
        { id: "pt", nome: "Língua Portuguesa" },
        { id: "df", nome: "LODF e realidade do DF", semConteudo: true },
        { id: "sus", nome: "SUS e saúde pública", semConteudo: true },
      ],
      extras: [
        "Lei Orgânica do DF",
        "DF, RIDE e política para mulheres (II PDPM, PDCV-Mulher, Lei Maria da Penha)",
        "Noções de primeiros socorros",
        "SUS: 8.080, 8.142, Decreto 7.508, CF arts. 196–200, 37, 194–195",
        "Ética no serviço público, segurança do paciente, LGPD na saúde",
        "Atualidades — só na prova discursiva",
      ],
    },
    {
      id: "especificos",
      lead: "Conhecimentos específicos do Cargo 2. O app reaproveita TI, SQL e segurança quando o assunto bate. O resto ainda não tem bateria própria.",
      itens: [{ id: "ti", nome: "TI (redes, SQL, segurança e o restante do edital)" }],
      extras: [
        "Engenharia e desenvolvimento de software (CMMI 3.0, Scrum, DevOps, OO, UML, testes, Java 21, Python 3.12, C# 12)",
        "Arquitetura, interoperabilidade e saúde digital (MVC, SOA, Docker, nuvem, HL7, FHIR, e-SUS, WCAG)",
        "Gestão de TI: ITIL 5, PMBOK 8, COBIT 2019",
        "Bancos de dados: modelagem, SQL ANSI, Oracle/MySQL/PostgreSQL, NoSQL, ETL, LGPD",
        "Segurança da informação: ISO 27001/27002, OWASP, criptografia, ICP-Brasil, BCP/DRP",
        "Infraestrutura e redes: OSI/TCP/IP, IPv4/IPv6, Linux, Windows Server, virtualização",
        "Fiscalização de contratos de TI (Lei 14.133/2021)",
      ],
    },
    {
      id: "discursiva",
      lead: "Texto dissertativo de até 30 linhas, tema comum a todas as especialidades. Atualidades do edital. Não é estudo de caso.",
      itens: [{ id: "red", nome: "Discursiva Cebraspe", soNav: false }],
    },
  ],
};

const BLOCOS_SEDF_2027 = {
  prova:
    "Edital nº 50, de 21/12/2026, banca Quadrix. Gestor em Políticas Públicas e Gestão Educacional – TI/Suporte Técnico (cargo 88). 3 vagas imediatas + 11 CR. Objetiva: 120 itens certo ou errado (30 básicos + 40 complementares + 50 específicos), +1 / −1 / 0, em 06/06/2027 de manhã. Gestor faz redação e estudo de caso em 22/08/2027 à tarde. Inscrição: 26/01 a 08/03/2027. TI Redes (cargo 87) fica como alternativa, fora deste foco.",
  grupos: [
    {
      id: "gerais",
      lead: "Conhecimentos básicos do item 22.2.2: Português e o bloco DF/RIDE, legislação, mulheres, primeiros socorros e SEI. Normas da carreira PPGE também entram nos básicos.",
      itens: [
        { id: "pt", nome: "Língua Portuguesa" },
        { id: "df", nome: "DF, RIDE e legislação básica", semConteudo: true },
      ],
      extras: [
        "Realidade do DF e da RIDE",
        "LODF (Título I; Título II, Cap. V Seção I e Cap. VI; Título VI, Cap. IV Seção I)",
        "LC 840/2011 (Títulos I, V, VI e VII)",
        "II PDPM, Lei Maria da Penha, Decreto 44.918/2023",
        "Primeiros socorros no ambiente escolar",
        "SEI 4.0",
        "Lei 5.106/2013, LAI-DF, LGPD, Código de Ética do DF",
      ],
    },
    {
      id: "complementares",
      lead: "Conhecimentos complementares da carreira Políticas Públicas e Gestão Educacional: D.Adm e noções de Administração Pública.",
      itens: [{ id: "adm", nome: "D.Adm e Administração Pública" }],
      extras: [
        "Organização administrativa, princípios, agentes, poderes, atos",
        "Processo administrativo no DF (Lei 9.784/1999 e Lei distrital 2.834/2001)",
        "Controle e responsabilidade civil do Estado",
        "Serviços públicos e Lei 13.460/2017",
        "Modelos patrimonialista, burocrático e gerencial; governança pública",
      ],
    },
    {
      id: "especificos",
      lead: "Específicos comuns da carreira (educação na CF, LDB, ECA) + TI Suporte Técnico do cargo 88. Sem bateria própria de suporte; o app reaproveita redes, SQL e segurança quando o tema coincide.",
      itens: [
        { id: "const", nome: "D.Const (educação na CF)" },
        { id: "legedu", nome: "LDB, ECA e normas CEDF", semConteudo: true },
        { id: "ti", nome: "TI Suporte Técnico" },
        { id: "ing", nome: "Inglês técnico", semConteudo: true },
      ],
      extras: [
        "CF arts. 205 a 214; LDB; ECA nos recortes do edital",
        "Resolução CEDF nº 2/2023; Lei Henry Borel",
        "Nuvem; segurança da informação e LGPD (caps. VI e VII)",
        "COBIT 2019, ITIL 5, projetos, Scrum/Kanban, Decreto distrital 48.900/2026",
        "Linux e Windows Server; virtualização; backup e alta disponibilidade",
        "Suporte: monitoramento, diagnóstico, automação",
        "Redes aplicadas ao suporte: OSI/TCP/IP, IPv4/IPv6, DNS, DHCP, HTTP, SSH, diretório, firewall/VPN",
        "Inglês técnico",
      ],
    },
    {
      id: "discursiva",
      lead: "Redação e estudo de caso no mesmo dia (22/08/2027, tarde, 3h no conjunto). O estudo de caso tem 1 questão prática com até 4 itens. Podem cair básicos, complementares e/ou específicos.",
      itens: [{ id: "red", nome: "Redação e estudo de caso", soNav: false }],
    },
  ],
};

function faseSesSedf(iso) {
  return SES_SEDF_FASES.find((f) => iso >= f.de && iso <= f.ate) || SES_SEDF_FASES[0];
}

function diasEntreIso(inicio, fim) {
  const a = new Date(`${inicio}T12:00:00`);
  const b = new Date(`${fim}T12:00:00`);
  return Math.round((b - a) / 86400000) + 1;
}

function blocoSes(materia, titulo, fazer) {
  return { materia, titulo, fazer };
}

function rodizio(lista, semana) {
  return lista[semana % lista.length];
}

const TI_COMUM = [
  blocoSes("TI", "Redes: OSI, TCP/IP, IPv4 e IPv6", "Tema comum aos dois editais. Q101–200 de TI no app, se ainda não fechou. Treino do app, não é questão oficial da banca."),
  blocoSes("TI", "SQL e modelagem", "SELECT, JOIN, PK/FK, normalização. Q201–300 de TI/SQL no app. Vale SES-DF (específico) e ajuda a base de dados; SEDF suporte cobra menos SQL, mas o raciocínio serve."),
  blocoSes("TI", "Segurança da informação", "CIA, autenticação, malware, LGPD. Q301–400 de TI/segurança no app. Os dois editais cobram segurança, cada um no seu recorte."),
  blocoSes("TI", "Nuvem, ITIL e governança", "IaaS/PaaS/SaaS, incidente/problema/mudança, noções de COBIT. Sem bateria própria: lê o edital e faz um mapa no papel."),
  blocoSes("TI", "Linux, Windows Server e virtualização", "Usuários, permissões, logs, backup. Comum a SES-DF infraestrutura e SEDF suporte."),
];

const PT_CE = [
  blocoSes("Português", "Interpretação e gêneros", "2 textos + 12 itens certo/errado. Banco de Português do app: treino, não prova oficial."),
  blocoSes("Português", "Coesão e reescrita", "Conectivos, reescrita, 12 itens. Os dois editais cobram reescrita."),
  blocoSes("Português", "Morfossintaxe e pontuação", "Classes, coordenação, subordinação, vírgula. 12 itens do banco do app."),
  blocoSes("Português", "Concordância, regência e crase", "15 itens. Anota a regra que você errou."),
];

const SES_ESP = [
  blocoSes("TI", "SES-DF · processos e requisitos", "CMMI 3.0, Scrum Guide 2020, DevOps/CI-CD, requisitos, UML. Sem bateria própria: mapa do edital + 8 itens de treino se houver no banco de TI."),
  blocoSes("TI", "SES-DF · OO, testes e linguagens", "OO, padrões, testes, Java 21, Python 3.12, C# 12/.NET 8. ADS ajuda na base; o edital pede essas versões."),
  blocoSes("TI", "SES-DF · arquitetura e saúde digital", "MVC, SOA, API, Docker/K8s, nuvem, HL7, FHIR, e-SUS APS, CNES, SIA, SIH, regulação, WCAG."),
  blocoSes("TI", "SES-DF · bancos e governança de dados", "Modelagem, SQL ANSI, Oracle/MySQL/PostgreSQL, NoSQL, ETL, LGPD em base de saúde, LAI. SQL do app quando o tema bater."),
  blocoSes("TI", "SES-DF · segurança e contratos de TI", "ISO 27001/27002/27005, NIST CSF 2.0, OWASP, ICP-Brasil, BCP/DRP, Lei 14.133 na contratação de TI."),
];

const SES_GERAIS = [
  blocoSes("SUS", "SES-DF · SUS e legislação de saúde", "8.080, 8.142, Decreto 7.508, CF 196–200, 37, 194–195. Sem bateria de concurso no app: lê o recorte do edital. Não usa o banco de residência."),
  blocoSes("Distrito Federal", "SES-DF · LODF e realidade do DF", "LODF: poderes, organização, tributação, ordem econômica. DF/RIDE e política para mulheres. Sem bateria no app."),
  blocoSes("SUS", "SES-DF · ética, paciente e LGPD", "LC 840 no que couber, segurança do paciente, NR-32, LGPD na saúde. Primeiros socorros: engasgo, sangramento, PCR."),
  blocoSes("Português", "SES-DF · Português Cebraspe", "Certo/errado com desconto por erro. Treina deixar em branco o que não sabe. Banco do app = treino."),
];

const SEDF_ESP = [
  blocoSes("TI", "SEDF · suporte e ambientes", "Linux/Windows Server, virtualização, backup, monitoramento, diagnóstico, automação de suporte. Cargo 88, não Redes."),
  blocoSes("TI", "SEDF · conectividade no suporte", "LAN/WAN, IPv4/IPv6, DNS, DHCP, HTTP/HTTPS, SSH, SMTP, IMAP, diretório, firewall/proxy/VPN no diagnóstico."),
  blocoSes("TI", "SEDF · nuvem, segurança e ITIL", "Nuvem, ISO 27001/27002, LGPD caps. VI e VII, COBIT 2019, ITIL 5, Decreto 48.900/2026, contratação de TI."),
  blocoSes("Inglês", "SEDF · inglês técnico", "Leitura de documentação de TI. Sem bateria no app: 1 texto curto + 8 termos."),
  blocoSes("Legislação educacional", "SEDF · educação na CF, LDB e ECA", "CF arts. 205–214, LDB nos títulos do edital, ECA nos recortes, Resolução CEDF 2/2023. D.Const do app cobre só a fatia da CF."),
];

const SEDF_COMP = [
  blocoSes("D.Adm", "SEDF · organização e princípios", "Direta/indireta, LIMPE, agentes, LC 840 Título II. Banco de D.Adm do app: treino Quadrix antigo, não o edital 50."),
  blocoSes("D.Adm", "SEDF · atos, poderes e processo", "Atos, poderes, processo administrativo no DF. Q351–500 se ainda fizer sentido; confere com o item 22.2.3.2.1."),
  blocoSes("D.Adm", "SEDF · controle e serviços públicos", "Controle, responsabilidade civil, Lei 13.460/2017. Administração pública: modelos e governança."),
  blocoSes("Distrito Federal", "SEDF · básicos DF, SEI e socorros", "DF/RIDE, LODF nos títulos do edital, LC 840, Maria da Penha, primeiros socorros, SEI 4.0. Sem bateria no app."),
];

function semanaDoPlanoSes(iso) {
  const a = new Date(`${SES_SEDF_INICIO}T12:00:00`);
  const b = new Date(`${iso}T12:00:00`);
  return Math.floor((b - a) / 86400000 / 7);
}

function blocoDoDiaSesSedf(iso, weekday, concursos) {
  const fase = faseSesSedf(iso);
  const sem = semanaDoPlanoSes(iso);
  const soSes = concursos.length === 1 && concursos[0] === "sesdf";
  const soSedf = concursos.length === 1 && concursos[0] === "sedf";

  if (iso === SES_SEDF_PROVA_SES) {
    return blocoSes("Prova", "SES-DF · objetiva e discursiva", "Prova à tarde, em Brasília, 4h30. 50 gerais + 70 específicos, certo ou errado com desconto, e discursiva de até 30 linhas. Sem estudo novo.");
  }
  if (iso === SES_SEDF_PROVA_SEDF) {
    return blocoSes("Prova", "SEDF · prova objetiva", "Prova de manhã. 120 itens certo ou errado (30+40+50), com desconto por erro. Sem estudo novo.");
  }
  if (iso === SES_SEDF_CASO_SEDF) {
    return blocoSes("Prova", "SEDF · redação e estudo de caso", "Tarde. Redação e estudo de caso do Gestor, 3h no conjunto. Só entra se a objetiva tiver classificado. Sem estudo novo.");
  }
  if (iso === "2027-01-26") {
    return blocoSes("D.Adm", "Abre inscrição SEDF", "Inscrição SEDF de 26/01 a 08/03/2027. Hoje: 40 min de D.Adm complementar + conferir o edital 50. TI Redes fica de fora deste foco.");
  }
  if (iso === "2027-02-17") {
    return blocoSes("TI", "Abre inscrição SES-DF", "Inscrição SES-DF de 17/02 a 09/03/2027. Hoje: específico de Analista de Sistemas + conferir o cargo 2 no Cebraspe.");
  }

  if (fase.id === "discursivas") {
    if (weekday === 6) return blocoSes("Redação", "Simulado SEDF · redação", "Fim de semana: redação Quadrix no tempo de prova. Tema ligado a educação, gestão ou TI na rede. Treino, não é tema oficial.");
    if (weekday === 0) return blocoSes("Estudo de caso", "Simulado SEDF · estudo de caso", "1 caso com até 4 itens, texto dissertativo. Usa um problema de suporte, segurança ou gestão de TI na escola. Treino autoral.");
    if (weekday === 1) return rodizio(SEDF_ESP, sem);
    if (weekday === 2) return rodizio(PT_CE, sem);
    if (weekday === 3) return blocoSes("Estudo de caso", "Estudo de caso · estrutura", "Lê o comando, marca os 4 pedidos, escreve 1 item em 25 min. Noite curta.");
    if (weekday === 4) return rodizio(SEDF_COMP, sem);
    return blocoSes("Redação", "Redação · parágrafo e tese", "Introdução + 1 desenvolvimento. 20–25 linhas no máximo nesta noite.");
  }

  if (fase.id === "reta-sedf" || soSedf) {
    if (weekday === 1) return rodizio(TI_COMUM, sem);
    if (weekday === 2) return rodizio(PT_CE, sem);
    if (weekday === 3) return rodizio(SEDF_ESP, sem);
    if (weekday === 4) return rodizio(SEDF_COMP, sem);
    if (weekday === 5) return rodizio(SEDF_ESP, sem + 1);
    if (weekday === 6) return blocoSes("TI", "Simulado Quadrix · objetiva", "Fim de semana: bloco maior de certo/errado no estilo Quadrix. Monta 30–40 itens de treino (PT + D.Adm + TI). Não é prova oficial.");
    return blocoSes("Redação", "SEDF · redação curta", "20–30 linhas. A discursiva oficial é só em 22/08, mas a objetiva não dispensa escrita clara.");
  }

  if (fase.id === "reta-ses" || soSes) {
    if (weekday === 1) return rodizio(TI_COMUM, sem);
    if (weekday === 2) return rodizio(PT_CE, sem);
    if (weekday === 3) return rodizio(SES_ESP, sem);
    if (weekday === 4) return rodizio(SES_GERAIS, sem);
    if (weekday === 5) return rodizio(SES_ESP, sem + 2);
    if (weekday === 6) return blocoSes("TI", "Simulado Cebraspe · SES-DF", "Fim de semana: 40–60 itens certo/errado com regra do erro (−1). Mistura gerais e específicos. Treino, não é caderno Cebraspe.");
    return blocoSes("Redação", "Discursiva Cebraspe", "Até 30 linhas, tema de atualidades do edital. Treina a fórmula NPD. Sem consulta.");
  }

  if (fase.id === "inscricoes") {
    if (weekday === 1) return rodizio(TI_COMUM, sem);
    if (weekday === 2) return rodizio(PT_CE, sem);
    if (weekday === 3) return soSedf ? rodizio(SEDF_ESP, sem) : rodizio(SES_ESP, sem);
    if (weekday === 4) return soSes ? rodizio(SES_GERAIS, sem) : rodizio(SEDF_COMP, sem);
    if (weekday === 5) return soSes ? rodizio(SES_ESP, sem + 1) : rodizio(SEDF_ESP, sem);
    if (weekday === 6) return blocoSes("TI", "Revisão longa · TI comum", "Fim de semana: redes + segurança + o específico da semana. 3h a 4h. Sem simulado oficial.");
    return blocoSes("Redação", "Escrita · Cebraspe e Quadrix", "Uma semana discursiva SES (30 linhas); na outra, redação SEDF. As duas bancas cobram texto, em dias diferentes.");
  }

  if (weekday === 1) return rodizio(TI_COMUM, sem);
  if (weekday === 2) return rodizio(PT_CE, sem);
  if (weekday === 3) return rodizio(TI_COMUM, sem + 2);
  if (weekday === 4) return soSedf ? rodizio(SEDF_COMP, sem) : rodizio(SES_GERAIS, sem);
  if (weekday === 5) return soSes ? rodizio(SES_ESP, sem) : rodizio(SEDF_ESP, sem);
  if (weekday === 6) return blocoSes("Português", "Revisão longa · certo/errado", "Fim de semana: PT + TI da semana. Treina deixar item em branco quando o desconto doeria.");
  return blocoSes("D.Adm", "Base · D.Adm e leitura do edital", "D.Adm entra forte na SEDF. Lê o quadro de conhecimentos dos dois editais e marca o que ainda não tem bateria no app.");
}

function janelaPlanoSesSedf() {
  return {
    inicio: SES_SEDF_INICIO,
    fim: SES_SEDF_FIM,
    dias: diasEntreIso(SES_SEDF_INICIO, SES_SEDF_FIM),
    semanaMax: 40,
    prova: SES_SEDF_PROVA_SES,
    provas: [SES_SEDF_PROVA_SES, SES_SEDF_PROVA_SEDF, SES_SEDF_CASO_SEDF],
    metaItens: 0,
    fases: SES_SEDF_FASES,
  };
}

function concursosPadraoSesSedf() {
  return SES_SEDF_CONCURSOS.slice();
}

function listaConcursosSesSedf(arg) {
  const raw = Array.isArray(arg) ? arg : arg == null || arg === "" ? [] : [arg];
  const lower = raw.map((c) => String(c || "").toLowerCase());
  const ids = SES_SEDF_CONCURSOS.filter((id) => lower.includes(id));
  return ids.length ? ids : concursosPadraoSesSedf();
}

function diasDoPlanoSesSedf(carga, concursos, api) {
  const ids = listaConcursosSesSedf(concursos);
  const janela = janelaPlanoSesSedf();
  const out = [];
  for (let i = 0; i < janela.dias; i += 1) {
    const d = api.dataDoPlano(i, janela.inicio);
    const iso = api.isoData(d);
    const bloco = blocoDoDiaSesSedf(iso, d.getDay(), ids);
    const horas = api.horasDoTurno(d, carga);
    const fase = faseSesSedf(iso);
    out.push({
      i,
      iso,
      data: d,
      semana: semanaDoPlanoSes(iso) + 1,
      concurso: ids[0],
      concursos: ids,
      fase: fase.nome,
      prova: iso === SES_SEDF_PROVA_SES || iso === SES_SEDF_PROVA_SEDF || iso === SES_SEDF_CASO_SEDF,
      ...bloco,
      horas,
      carga: api.rotuloHoras(horas),
      fazer: api.adaptarFazer(bloco.fazer, horas, bloco.materia),
    });
  }
  return api.anexarRevisoes(out).map((d) => (d.prova ? { ...d, revisoes: [] } : d));
}

function mapaProvaSesSedf(concursos) {
  return listaConcursosSesSedf(concursos)
    .map((id) => {
      const def = id === "sesdf" ? BLOCOS_SES_DF : BLOCOS_SEDF_2027;
      const c = window.CNAPROVADO_PLANOS?.CONCURSOS?.[id];
      if (!c) return null;
      const grupos = (def.grupos || []).map((g) => ({
        id: g.id,
        titulo: window.CNAPROVADO_PLANOS.BLOCO_TITULO[g.id] || g.id,
        curto: { gerais: "Gerais", complementares: "Complementares", especificos: "Específicos", discursiva: "Discursiva" }[g.id] || g.id,
        lead: g.lead || "",
        itens: (g.itens || []).map((it) => ({
          ...it,
          appId: window.CNAPROVADO_PLANOS.materiaParaApp(it.id),
          nav: it.soNav !== false && it.id !== "red",
        })),
        extras: g.extras || [],
      }));
      return {
        id,
        nome: c.nome,
        banca: c.banca,
        cargo: id === "sedf" ? "Gestor · TI Suporte Técnico" : id === "sesdf" ? "Analista de Sistemas" : c.cargo,
        prova: def.prova,
        grupos,
      };
    })
    .filter(Boolean);
}

function focoEhSesSedf(foco, pessoa) {
  return foco === "ses-sedf" && pessoa !== "amanda";
}

(function ligarPlanoSesSedf() {
  const api = window.CNAPROVADO_PLANOS;
  if (!api) return;
  const orig = {
    concursosDaPessoa: api.concursosDaPessoa,
    concursosPadrao: api.concursosPadrao,
    listaConcursos: api.listaConcursos,
    chaveConcursos: api.chaveConcursos,
    nomesConcursos: api.nomesConcursos,
    janelaDoPlano: api.janelaDoPlano,
    diasDoPlano: api.diasDoPlano,
    mapaProva: api.mapaProva,
    metaPlano: api.metaPlano,
    cargoDoConcurso: api.cargoDoConcurso,
    gruposDoConcurso: api.gruposDoConcurso,
    blocoProvaDoConcurso: api.blocoProvaDoConcurso,
    blocoDaMateria: api.blocoDaMateria,
    provaDoConcurso: api.provaDoConcurso,
  };

  api.concursosDaPessoa = function (pessoa, foco) {
    if (focoEhSesSedf(foco, pessoa)) return SES_SEDF_CONCURSOS.slice();
    return orig.concursosDaPessoa(pessoa);
  };
  api.concursosPadrao = function (pessoa, foco) {
    if (focoEhSesSedf(foco, pessoa)) return concursosPadraoSesSedf();
    return orig.concursosPadrao(pessoa);
  };
  api.listaConcursos = function (arg, pessoa, foco) {
    if (focoEhSesSedf(foco, pessoa)) return listaConcursosSesSedf(arg);
    return orig.listaConcursos(arg, pessoa);
  };
  api.chaveConcursos = function (arg, pessoa, foco) {
    return api.listaConcursos(arg, pessoa, foco).join("+");
  };
  api.nomesConcursos = function (arg, pessoa, foco) {
    return api
      .listaConcursos(arg, pessoa, foco)
      .map((id) => api.CONCURSOS[id]?.nome || id)
      .join(" · ");
  };
  api.janelaDoPlano = function (pessoa, concursos, foco) {
    if (focoEhSesSedf(foco, pessoa)) return janelaPlanoSesSedf();
    return orig.janelaDoPlano(pessoa, concursos);
  };
  api.diasDoPlano = function (kind, carga, concurso, foco) {
    if (focoEhSesSedf(foco, kind)) return diasDoPlanoSesSedf(carga, concurso, api);
    return orig.diasDoPlano(kind, carga, concurso);
  };
  api.mapaProva = function (pessoa, concursos, foco) {
    if (focoEhSesSedf(foco, pessoa)) return mapaProvaSesSedf(concursos);
    return orig.mapaProva(pessoa, concursos);
  };
  api.cargoDoConcurso = function (id, pessoa, foco) {
    if (focoEhSesSedf(foco, pessoa) && id === "sedf") return "Gestor · TI Suporte Técnico";
    if (focoEhSesSedf(foco, pessoa) && id === "sesdf") return "Analista de Sistemas";
    return orig.cargoDoConcurso(id, pessoa);
  };
  api.gruposDoConcurso = function (concurso, pessoa, foco) {
    if (focoEhSesSedf(foco, pessoa) && (concurso === "sesdf" || concurso === "sedf")) {
      const bloco = mapaProvaSesSedf([concurso])[0];
      return bloco?.grupos || [];
    }
    return orig.gruposDoConcurso(concurso, pessoa);
  };
  api.blocoProvaDoConcurso = function (concurso, pessoa, foco) {
    if (focoEhSesSedf(foco, pessoa) && (concurso === "sesdf" || concurso === "sedf")) {
      return mapaProvaSesSedf([concurso])[0] || null;
    }
    return orig.blocoProvaDoConcurso(concurso, pessoa);
  };
  api.provaDoConcurso = function (concurso, pessoa, foco) {
    if (focoEhSesSedf(foco, pessoa) && (concurso === "sesdf" || concurso === "sedf")) {
      return mapaProvaSesSedf([concurso])[0]?.prova || "";
    }
    return orig.provaDoConcurso(concurso, pessoa);
  };
  api.blocoDaMateria = function (concurso, materia, pessoa, foco) {
    if (focoEhSesSedf(foco, pessoa)) {
      const mid = api.materiaDoApp(materia);
      const grupos = api.gruposDoConcurso(concurso, pessoa, foco);
      for (const g of grupos) {
        if (g.itens.some((it) => it.id === mid || it.appId === materia)) return g;
      }
      return null;
    }
    return orig.blocoDaMateria(concurso, materia, pessoa);
  };
  api.metaPlano = function (pessoa, concurso, foco) {
    if (!focoEhSesSedf(foco, pessoa)) return orig.metaPlano(pessoa, concurso);
    const ids = api.listaConcursos(concurso, pessoa, foco);
    const c = api.CONCURSOS[ids[0]];
    const alvo =
      ids.length === 1
        ? `${c.nome} · ${api.cargoDoConcurso(ids[0], pessoa, foco)} · ${c.banca}`
        : api.nomesConcursos(ids, pessoa, foco);
    return {
      id: "gabriel",
      dono: "Gabriel",
      email: api.EMAIL_GABRIEL,
      materias: "Português, TI comum, específicos de cada edital, D.Adm da SEDF, SUS da SES-DF e as discursivas de cada banca",
      concurso: ids[0],
      concursos: ids,
      alvo,
    };
  };
})();

window.CNAPROVADO_SES_SEDF = {
  SES_SEDF_CONCURSOS,
  SES_SEDF_INICIO,
  SES_SEDF_FIM,
  SES_SEDF_FASES,
  BLOCOS_SES_DF,
  BLOCOS_SEDF_2027,
  janelaPlanoSesSedf,
  concursosPadraoSesSedf,
  listaConcursosSesSedf,
  diasDoPlanoSesSedf,
  mapaProvaSesSedf,
  faseSesSedf,
};
