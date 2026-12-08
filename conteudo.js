/* =====================================================================
   CONTEÚDO DO SITE — este é o único arquivo que você precisa editar
   para atualizar materiais, horários e disciplinas.
   =====================================================================

   COMO ESCREVER (uma instrução por linha):

   @ ovinocultura           → começa uma disciplina nova (vira o endereço site/#ovinocultura;
                              use letras minúsculas, sem acento e sem espaço)
   menu: Ovinocultura       → nome que aparece no menu do topo
   area: Produção animal    → selo amarelo do cartão na página inicial
   resumo: ...              → texto curto do cartão na página inicial
   etiqueta: ...            → selo no topo da página da disciplina
   titulo: ...              → título grande da página
   descricao: ...           → texto de apresentação da disciplina

   ficha: Rótulo | texto | link (opcional)
                            → cartão de informação (Curso, Semestre, Horário...).
                              Repetir o mesmo rótulo em seguida = nova linha no mesmo cartão.

   # Título da seção        → abre um quadro branco (ex.: Materiais de aula)
   # Título | selo          → quadro com um selo amarelo ao lado do título
   ## Subtítulo             → abre um grupo dentro da seção (ex.: Raças)
   > texto                  → observação em cinza
   - texto                  → item de lista com marcador

   Título | link | descrição
                            → MATERIAL. O ícone é escolhido sozinho pelo link:
                                materiais/arquivo.pdf  → PDF (abre/baixa o arquivo)
                                open.spotify.com/...   → Spotify (verde)
                                youtube.com / youtu.be → YouTube (vermelho)
                                outro endereço         → link
                              Se a descrição tiver a palavra "slides", aparece o ícone de projetor.
                              Deixe o link vazio (Título | | descrição) para mostrar "em breve".
   * Título | link | descrição
                            → material complementar (ícone dourado)

   // texto                 → comentário: é ignorado, não aparece no site
   qualquer outra linha     → parágrafo de texto

   CUIDADOS:
   • Não apague as duas linhas com o acento grave ( ` ) no início e no fim do conteúdo.
   • Não use o acento grave ( ` ) dentro do texto.
   • PDFs novos vão na pasta "materiais", com nome sem acento e sem espaço
     (ex.: nutricao-ovelha-gestante.pdf). O link fica: materiais/nutricao-ovelha-gestante.pdf
   • A ordem das disciplinas no menu é a ordem em que aparecem aqui.
   ===================================================================== */

window.CONTEUDO = `

// =====================================================================
@ ovinocultura
// =====================================================================
menu: Ovinocultura
area: Produção animal
resumo: Raças, manejo reprodutivo, sanitário e alimentar de ovinos; produção de cordeiros para carne.
etiqueta: Produção animal · Cursos técnicos
titulo: Ovinocultura
descricao: A ovinocultura brasileira tem ganhado destaque como alternativa sustentável e rentável, impulsionada pela demanda por carne, lã e couro. O Brasil possui um rebanho de aproximadamente 21 milhões de cabeças, concentrado no Sul, Nordeste e Centro-Oeste. A atividade contribui para a agricultura familiar, agrega valor à produção rural. Tecnologias como melhoramento genético e manejo intensivo elevam a produtividade. Com potencial de crescimento, a ovinocultura se consolida como setor estratégico para a economia e segurança alimentar, aliando tradição e inovação. Neste semestre discutiremos aspectos históricos, técnicos, manejos, principais avanços e desafios na área.

ficha: Curso | Téc. em Agropecuária (TA) | https://www.ufsm.br/cursos/tecnico/santa-maria/agropecuaria
ficha: Curso | Téc. em Zootecnia (TZ) | https://www.ufsm.br/cursos/tecnico/santa-maria/zootecnia
ficha: Semestre | 2026/2
ficha: Horário e local | 2ª-feira 7:30-10:30 (TA) · Sala F110
ficha: Horário e local | 5ª-feira 7:30-10:30 (TZ) · Sala F111

# Informações sobre as disciplinas
> Clique para abrir a ementa oficial no Portal UFSM.
Ovinocultura (CPOCU101) | https://portal.ufsm.br/documentos/download.html?action=componente&download=false&id=3705881 | Téc. em Agropecuária · Ementa oficial
Ovinocultura I (CPOVC103) | https://portal.ufsm.br/documentos/download.html?action=componente&download=false&id=219558 | Téc. em Zootecnia · Ementa oficial
Ovinocultura II (CPOVC104) | https://portal.ufsm.br/documentos/download.html?action=componente&download=false&id=219559 | Téc. em Zootecnia · Ementa oficial

# Materiais de aula

## Introdução a ovinocultura
Slides da aula – Introdução 2026 | materiais/slides-introducao-2026.pdf | PDF · 79 slides · 9,5 MB
Texto de apoio – Introdução a ovinocultura | materiais/texto-introducao-a-ovinocultura.pdf | PDF · 5 páginas
Um breve histórico sobre a ovinocultura no Brasil e no RS | https://open.spotify.com/episode/61UrfkKPlHv2cBhGb8Ile1?si=NvXw6fq1QyS3XVa3G7liXQ | Podcast Vale nota Professor? · Spotify

## Raças
Guia Prático de Ovinocultura: Principais raças criadas no Brasil | materiais/guia-racas-ovinas.pdf | PDF · 19 páginas

## Avaliação de idade média e ECC
Slides da aula – Manejo geral de ovinos: cronologia dentária e ECC | materiais/slides-manejo-cronologia-dentaria-ecc.pdf | PDF · 46 slides · 6,3 MB
Guia Prático de Ovinocultura: Cronologia Dentária e Escore de Condição Corporal (ECC) | materiais/guia-cronologia-dentaria-ecc.pdf | PDF · 5 páginas
Manejo de ovinos: avaliação da idade e ECC médios (videoaula) | https://open.spotify.com/episode/08ELb6u7XHQK1KmWw7ugtb?si=1689caa8128b440a | Podcast Vale nota Professor? · Spotify
* Determinação da idade de ovinos baseada na dentição (material complementar) | materiais/embrapa-idade-denticao.pdf | Embrapa Pantanal (2005) · Fôlder · PDF
* Determinação do escore corporal dos ovinos (material complementar) | materiais/embrapa-ecc-ovinos.pdf | Embrapa Pantanal (2005) · Fôlder · PDF

## Fases da produção
Slides da aula – Reprodução | materiais/fases-producao-reproducao.pdf | PDF · 17 slides · 1,6 MB
Fase reprodutiva: da reprodução ao parto | materiais/texto-reproducao.pdf | PDF · 5 páginas
Slides da aula – Gestação, parto e primeiros cuidados com os cordeiros | materiais/slides-gestacao-parto-cordeiros.pdf | PDF · 30 slides · 2,3 MB
Fase reprodutiva: cuidados com a matriz e o cordeiro recém-nascido | materiais/texto-cuidados-matriz-cordeiro.pdf | PDF · 7 páginas
Reprodução em ovinos: um breve resumo | https://open.spotify.com/episode/1NaerispqqQkEUDFnb8M3d?si=2780fbab21b24efd | Podcast Vale nota Professor? · Spotify
Cuidados com a matriz e o cordeiro no pós-parto | https://www.youtube.com/watch?v=M-rIjbf9tJg | Podcast Vale nota Professor? · YouTube
Slides da aula – Aspectos introdutórios ligados ao desmame em ovinos | materiais/slides-desmame.pdf | PDF · 11 slides
Desmame em ovinos: um breve resumo | materiais/texto-desmame-resumo.pdf | PDF · 7 páginas
Bases da fisiologia do desmame em ovinos | https://youtu.be/xzPBIJQSZ8c?si=qN-cUf8tDLiIoInI | Podcast Vale nota Professor? · YouTube
Bases da fisiologia do desmame em ovinos | https://open.spotify.com/episode/5Ya7JAgpNrQXmTMHJH0IS9?si=ZUyf88iOQCuOk7A2d0h6Zg | Podcast Vale nota Professor? · Spotify

# Material complementar
* Fatores que influenciam no consumo de carne ovina | materiais/fatores-consumo-carne-ovina.pdf | Santos & Borges (2019) · Consumer Behavior Review · PDF


// =====================================================================
@ bovinocultura
// =====================================================================
menu: Bovinocultura de Corte
area: Produção animal
resumo: Sistemas de cria, recria e terminação, índices zootécnicos e cadeia produtiva da carne bovina.
etiqueta: Produção animal · Cursos técnicos
titulo: Bovinocultura de Corte
descricao: Sistemas de cria, recria e terminação, índices zootécnicos e cadeia produtiva da carne bovina.

// Quando tiver as informações, apague as duas barras (//) do início das linhas abaixo e preencha:
// ficha: Curso | Téc. em Agropecuária (TA) | https://www.ufsm.br/cursos/tecnico/santa-maria/agropecuaria
// ficha: Semestre | 2026/2
// ficha: Horário e local | dia, horário · Sala
//
// # Ementa
// Texto da ementa oficial.
//
// # Objetivos
// - Objetivo 1
// - Objetivo 2
//
// # Bibliografia
// - Referência básica 1
// - Referência complementar 1

# Materiais de aula
> Conteúdo em preparação. Os materiais serão publicados ao longo do semestre.
// ## Unidade 1 – Título da unidade
// Slides da aula – Título | materiais/nome-do-arquivo.pdf | PDF · 20 slides


// =====================================================================
@ outras-disciplinas
// =====================================================================
menu: Outras disciplinas
area: Medicina veterinária
resumo: Colaboração nas disciplinas de Patologia de Pequenos Animais e Patologia de Ruminantes e Equinos (LPV/UFSM).
etiqueta: Medicina veterinária · Nível superior e pós-graduação
titulo: Outras disciplinas
descricao: Disciplinas e colaborações na área de medicina veterinária, junto ao SEDIVET/LPV – UFSM e ao PPGCVet – IFAM.

# Patologia de Pequenos Animais | Colaboração · LPV/UFSM
ficha: Curso | Medicina Veterinária – UFSM
> Materiais em breve.

# Patologia de Ruminantes e Equinos | Colaboração · LPV/UFSM
ficha: Curso | Medicina Veterinária – UFSM
> Materiais em breve.

// Modelo para uma disciplina da pós-graduação (apague as // para usar):
// # Nome da disciplina | PPGCVet – IFAM
// Breve descrição da disciplina.
// ficha: Programa | PPGCVet – IFAM
// ficha: Período | 2027/1

`;
