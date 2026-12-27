# CNAPROVADO

App de estudo para concursos: https://gabriel7z.github.io/CNAPROVADO/

- Abas de matéria (D.Adm, Português, Constitucional; dá para criar outras)
- Questões, cards estilo Anki, avatar, gráficos e ranking
- D.Adm: 200 questões (Tópicos 1 a 4, Thállius Moraes) e 200 cards Anki
- Questões com o link da aula/playlist no YouTube (D.Adm Thállius, PT Noslen, D.Const JC Concursos, TI Emannuelle). O vídeo não fica no app — só o link.
- Quatro concursos no Gabriel (SEDF, PM DF, TCE-GO e CGU AFFC 2026, 14/09 a 13/10/2026) e sprint de 60 dias na Amanda (CGU AFFC Auditoria, 14/10 a 12/12/2026, meta 200 itens/dia). Gabriel (`ggabriel.ferreira.099@gmail.com`): D.Adm, D.Const, Português, TI e redação. Amanda: auditoria, controle, D.Adm, D.Const, ética e discursiva (sem TI, sem odontologia neste sprint)
- Aba Afinidade: assuntos que valem em todos os concursos marcados, em alguns, ou só em um
- Conta e ranking na nuvem com Supabase (as questões continuam neste site; o banco guarda pessoas e resultados)
- Nesta ramificação há também a trilha **Residência** da Amanda (Saúde da Família · Odontologia · SES-DF · IADES · 2028): diagnóstico de 20 dias, 50 questões/dia, lançamento de nota e regra 85/70. O modo concurso continua no botão ao lado. Ainda não há banco de questões de residência; o app aponta o Gran Questões (matéria + banca IADES) em vez de inventar itens.

## Ligar o Supabase (ranking e login)

1. Cria um projeto em https://supabase.com
2. Authentication → Providers → Email: desliga **Confirm email** (mais simples para começar)
3. SQL Editor: cola e roda o arquivo `supabase.sql`
4. Project Settings → API: copia a **URL** e a chave **anon** ou **publishable** (`sb_publishable_...`)
5. Cola no `supabase-config.js` e publica no `main` (senão só o seu navegador vê a nuvem)
6. Nunca cola a chave **service_role** / **secret** no site

Enquanto as chaves não estiverem no arquivo, o estudo local segue igual. Na aba Avatar dá para colar URL/chave só neste aparelho, para testar.
