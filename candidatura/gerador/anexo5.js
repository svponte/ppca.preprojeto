const { makeDoc, save, TEXT_W } = require('./build_lib');

const W = [TEXT_W - 2600, 1300, 1300];
const H = ['Item', 'Candidato', 'Comissão'];

const mestrado = [
  ['PPCA0002', 'Fundamentos de Banco de Dados', '02 a 05/2021', 'SS'],
  ['PPCA0003', 'Análise Estatística de Dados e Informações', '02 a 05/2021', 'MM'],
  ['PPCA0004', 'Mineração de Dados', '02 a 05/2021', 'MM'],
  ['PPCA0005', 'Fundamentos em Pesquisa Operacional', '02 a 05/2021', 'MS'],
  ['PPCA0006', 'Gestão de Projetos de TI', '02 a 05/2021', 'MS'],
  ['PPCA2211', 'Algoritmos e Estruturas de Dados', '02 a 05/2021', 'MS'],
  ['PPCA0025', 'Banco de Dados Massivos', '07 a 11/2021', 'SS'],
  ['PPCA0026', 'Métodos Computacionais Intensivos para Mineração de Dados', '07 a 11/2021', 'MM'],
  ['PPCA0027', 'Mineração de Dados Massivos', '07 a 11/2021', 'SS'],
  ['PPCA0028', 'Noções Básicas de Seleção de Amostras', '07 a 11/2021', 'MM'],
  ['PPCA0030', 'Tópicos Avançados em Mineração de Dados', '07 a 11/2021', 'SS'],
  ['PPCA0029', 'Pesquisa em Mineração de Dados', '01 a 05/2022', 'SS'],
];
const especial = [
  ['PPCA0056', 'Engenharia de Software Seguro', '03 a 07/2026', 'MS'],
  ['PPCA0051', 'Fatores Humanos na Cibersegurança', '03 a 10/2026', 'SS'],
];

const body = [
  ['c', '**ANEXO V**'],
  ['c', '**TABELA DE PONTUAÇÃO DO CURRÍCULO LATTES/CNPq**'],
  ['c', 'Edital PPCA nº 05/2026, Doutorado Profissional em Computação Aplicada, 2027/1', 0, { size: 22 }],
  ['c', '**Candidato:** Samuel Victor Cavalcante da Ponte   |   **Lattes:** http://lattes.cnpq.br/3071507656218487', 60, { size: 22 }],
  ['pn', '**1. Eixo de pesquisa em Cibersegurança:**   [X] Ciência dos Dados   [ ] Engenharia de Software   [ ] Gestão de Risco'],

  ['caption', '**Formação de graduação e de pós-graduação (MÁXIMO: 20 pontos)**'],
  ['table', H, [
    ['**1ª Graduação:** Tecnólogo em Processamento de Dados, Universidade Católica de Brasília (UCB), 1992 a 1996 (curta duração)', '5', ''],
    ['**2ª Graduação:** não possui', '0', ''],
    ['**1ª Especialização:** Engenharia de Software, Universidade Estadual de Campinas (UNICAMP), 1998 a 2000', '5', ''],
    ['**2ª Especialização:** não possui', '0', ''],
    ['**Mestrado ou doutorado:** Mestrado em Computação Aplicada, PPCA/UnB, 2021 a 2024 (defesa em 24/10/2024)', '10', ''],
    ['**Subtotal (máximo 20)**', '**20**', ''],
  ], W],

  ['caption', '**Formação Complementar (MÁXIMO: 30 pontos)**'],
  ['table', H, [
    ['**Cursos técnicos:** não pontuados', '0', ''],
    ['**Disciplinas cursadas com aprovação no PPCA (2 pontos cada):** 14 disciplinas, sendo 12 como aluno regular do mestrado (2021 e 2022) e 2 como aluno especial (2026), discriminadas abaixo', '28', ''],
    ['**Certificações:** não pontuadas', '0', ''],
    ['**Estágios sanduíches ou visitas técnicas:** não pontuados', '0', ''],
    ['**Subtotal (máximo 30)**', '**28**', ''],
  ], W],
  ['caption', 'Disciplinas cursadas com aprovação no PPCA'],
  ['table', ['Código', 'Disciplina', 'Período', 'CH', 'Menção', 'Pontos'], [
    ...mestrado.map(([c, n, p, m]) => [c, n + ' (aluno regular, mestrado)', p, '30 h', m, '2']),
    ...especial.map(([c, n, p, m]) => [c, n + ' (aluno especial)', p, '60 h', m, '2']),
    ['', '**Total: 14 disciplinas (12 como aluno regular, 2 como aluno especial), 480 h**', '', '', '', '**28**'],
  ], [1100, TEXT_W - 1100 - 1400 - 700 - 900 - 800, 1400, 700, 900, 800]],

  ['caption', '**Produção técnica e científica (MÁXIMO: 30 pontos)**'],
  ['table', H, [
    ['**Artigos científicos publicados em evento com referee ou patentes (5 pontos, até 20):** não pontuados', '0', ''],
    ['**Capítulos de livro, artigos técnicos publicados em revista técnica e softwares com registro no INPI (5 pontos por item, até 20):** DA PONTE, S. V. C.; VICTORINO, M. C. Optimizing Information Organization in the Electronic Information System (SEI) for Enhanced Analytical Queries and Auditing Capabilities. In: *Lecture Notes in Networks and Systems*. Springer Nature Switzerland, 2026. p. 148-162.', '5', ''],
    ['**Apresentação de trabalhos em eventos com referees (2 pontos por trabalho, até 10):** não pontuados', '0', ''],
    ['**Subtotal (máximo 30)**', '**5**', ''],
  ], W],

  ['caption', '**Atuação Profissional (MÁXIMO: 20 pontos)**'],
  ['table', H, [
    ['**Participação em projetos de pesquisa científica ou tecnológica finalizados (10 pontos por projeto, até 20):** não pontuados', '0', ''],
    ['**Coordenação de projeto, coordenação de comissão técnica, exercício de chefia ou magistério em IES (5 por ano ou item):** não pontuados', '0', ''],
    ['**Subtotal (máximo 20)**', '**0**', ''],
  ], W],

  ['caption', '**Resumo**'],
  ['table', ['Grupo', 'Candidato', 'Comissão'], [
    ['Formação de graduação e de pós-graduação', '20', ''],
    ['Formação Complementar', '28', ''],
    ['Produção técnica e científica', '5', ''],
    ['Atuação Profissional', '0', ''],
    ['**TOTAL**', '**53**', ''],
  ], W],

  ['pn', '**Comprovantes anexados:** diplomas e históricos de graduação, especialização e mestrado; histórico de aluno especial do PPCA (matrícula 261109676, emitido em 04/12/2026, código de verificação 2bc12fc17d); comprovante do capítulo de livro.'],
  ['ref', 'Brasília, 4 de dezembro de 2026.'],
  ['ref', '_____________________________________________   Samuel Victor Cavalcante da Ponte'],
];

(async () => {
  const doc = makeDoc({ body, title: 'Anexo V: Tabela de Pontuação do Currículo Lattes' });
  await save(doc, process.argv[2] || 'anexo5.docx');
})();
