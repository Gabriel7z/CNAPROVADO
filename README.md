# CNAPROVADO

App de estudo para concursos: https://gabriel7z.github.io/CNAPROVADO/

- Abas de matéria (D.Adm, Português, Constitucional; dá para criar outras)
- Questões, cards estilo Anki, avatar, gráficos e ranking
- D.Adm: 200 questões (Tópicos 1 a 4, Thállius Moraes) e 200 cards Anki
- Questões com o link da aula/playlist no YouTube (D.Adm Thállius, PT Noslen, D.Const JC Concursos, TI Emannuelle). O vídeo não fica no app — só o link.
- Gabriel (`ggabriel.ferreira.099@gmail.com`): plano SES-DF Analista de Sistemas (Cebraspe, 02/05/2027) e SEDF Gestor TI Suporte Técnico (Quadrix, objetiva 06/06/2027, redação e estudo de caso 22/08/2027), de 27/12/2026 a 22/08/2027. Outras contas que não são da Amanda continuam no recorte antigo (SEDF, PM DF, TCE-GO e CGU). O conteúdo de concurso da Amanda permanece no código, mas a conta da Amanda não abre esse mapa.
- Aba Afinidade: assuntos que valem em todos os concursos marcados, em alguns, ou só em um
- Conta e ranking na nuvem com Supabase (as questões continuam neste site; o banco guarda pessoas e resultados)
- A conta da Amanda abre só a residência (Saúde da Família · Odontologia · SES-DF · IADES · 2028): diagnóstico de 20 dias, 50 questões/dia, 1.000 questões de treino autorais, lançamento de nota e regra 85/70. Ela não vê matérias de concurso nem um botão para voltar ao concurso. A conta do Gabriel continua no concurso. As questões de residência são de treino, não oficiais da IADES.

## Ligar o Supabase (ranking e login)

1. Cria um projeto em https://supabase.com
2. Authentication → Providers → Email: desliga **Confirm email** (mais simples para começar)
3. SQL Editor: cola e roda o arquivo `supabase.sql`
4. Project Settings → API: copia a **URL** e a chave **anon** ou **publishable** (`sb_publishable_...`)
5. Cola no `supabase-config.js` e publica no `main` (senão só o seu navegador vê a nuvem)
6. Nunca cola a chave **service_role** / **secret** no site

Enquanto as chaves não estiverem no arquivo, o estudo local segue igual. Na aba Avatar dá para colar URL/chave só neste aparelho, para testar.
