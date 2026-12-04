const { makeDoc, save } = require('./build_lib');

const body = [
  ['c', '**TEXTO DE APRESENTAÇÃO DE CANDIDATURA (ANEXO III)**'],
  ['c', 'Edital PPCA nº 05/2026, Doutorado Profissional em Computação Aplicada, 1º período letivo de 2027'],
  ['c', '**Candidato:** Samuel Victor Cavalcante da Ponte   |   **Eixo:** Ciência dos Dados (Cibersegurança)', 120],
  ['c', '**Pré-projeto:** Controle de acesso refinado e auditável em assistentes LLM auto-hospedados com RAG: um estudo de caso em administração de bancos de dados', 0, { size: 22 }],

  ['h2', '1. Trajetória acadêmica e profissional e motivação'],
  ['p', 'Sou Analista de Tecnologia da Informação da Universidade de Brasília desde novembro de 2016, servidor do quadro permanente, lotado na Secretaria de Tecnologia da Informação (STI), onde atuo como administrador de bancos de dados (DBA). Minha rotina envolve a administração de instâncias PostgreSQL e SQL Server que sustentam os sistemas acadêmicos e administrativos da universidade: monitoramento com Zabbix, automação em bash e SQL, cópias de segurança, alta disponibilidade e migração de versões. **[CONFIRMAR: graduação e especialização, com instituição e ano.]**'],
  ['p', 'Concluí o mestrado no próprio PPCA em 2024, sob orientação do Prof. Marcio Victorino. **[CONFIRMAR: título e tema da dissertação, em uma frase, e o que dela se aproveita neste projeto.]** O mestrado consolidou em mim o hábito de transformar problemas do dia a dia da STI em perguntas de pesquisa e de buscar respostas que voltem para a operação.'],
  ['p', 'A motivação para o doutorado profissional nasce dessa experiência. Nos últimos anos, os modelos de linguagem passaram a ser usados por profissionais de TI em praticamente todas as tarefas, e eu mesmo os utilizo para revisar scripts e redigir procedimentos. Ao mesmo tempo, percebi que a forma mais comum de uso, enviar dúvidas e trechos de configuração a serviços externos, é incompatível com o grau de sigilo da informação que administramos. O Doutorado Profissional em Computação Aplicada da UnB, com a Cibersegurança como linha de pesquisa e o foco em problemas que o candidato enfrenta em sua atividade profissional, é o lugar natural para investigar essa contradição com rigor científico.'],

  ['h2', '2. Relação entre formação, experiência e o pré-projeto'],
  ['p', 'O pré-projeto formaliza e estende controles que já pratico no trabalho. Conduzo a padronização das permissões dos bancos PostgreSQL da STI segundo um modelo de papéis por banco (proprietário, leitura e escrita, somente leitura), com scripts transacionais que auditam as listas de controle de acesso antes e depois de cada mudança. Mantenho rotinas automatizadas de mascaramento de dados para que ambientes não produtivos não exponham informação pessoal, com as credenciais retiradas dos scripts e guardadas em local de acesso restrito. Implantei o monitoramento de comandos DDL com alertas no Zabbix e acompanho a sincronização de logins entre os nós de um cluster SQL Server com alta disponibilidade.'],
  ['p', 'Essa experiência mostra, na prática, que controle de acesso, mascaramento e auditoria são o que separa uma ferramenta útil de um risco institucional. É exatamente essa camada que falta aos assistentes baseados em LLM, e é ela o objeto do pré-projeto. A proximidade com a operação também garante a viabilidade: os experimentos serão conduzidos nos ambientes de desenvolvimento e homologação que administro, com casos de uso reais da equipe.'],

  ['h2', '3. Problema, tema e justificativa'],
  ['p', 'Assistentes baseados em LLM com geração aumentada por recuperação (RAG) tornam consultável em linguagem natural o conhecimento operacional de uma equipe, mas concentram num único ponto de consulta informações que a organização mantém segmentadas por papel, área e grau de sigilo. Em bancos de dados, a segmentação tem uma dimensão própria: quem pode ver a estrutura (esquemas, índices, planos de execução) nem sempre pode ver os valores (literais de consultas, dados), e vice-versa. Os controles mais comuns dependem de instruções ao próprio modelo, que podem ser contornadas por injeção de prompt, e não deixam trilha verificável do que foi acessado.'],
  ['p', 'Há ainda um risco menos visível: a inferência por agregação. Fragmentos inofensivos, enviados de forma esparsa a provedores externos de IA ao longo de meses, podem ser combinados para revelar topologia, contas e vulnerabilidades, sem que a organização perceba. O mesmo pode ocorrer internamente, quando um usuário autorizado junta respostas parciais obtidas em sessões distintas. O tema justifica um doutorado porque exige um modelo de ameaças próprio, uma arquitetura nova e avaliação experimental sob ataque, e porque o problema não se restringe à STI: repete-se em toda a infraestrutura da UnB, em outras universidades e em órgãos como tribunais, onde o sigilo é exigência legal.'],

  ['h2', '4. Questão de pesquisa'],
  ['p', 'Como projetar uma arquitetura de assistente LLM auto-hospedado com RAG que imponha controle de acesso refinado (por domínio, por natureza da informação, estrutural ou valor, e por sensibilidade) de forma independente do modelo, resistente a ataques de extração e de inferência por agregação, e com trilha de auditoria verificável?'],

  ['h2', '5. Hipótese de pesquisa'],
  ['p', 'A aplicação do controle de acesso fora do modelo, antes da recuperação e das chamadas de ferramentas, combinada a índices segregados por sensibilidade e a auditoria encadeada, reduz significativamente a taxa de vazamento acima do privilégio em relação a abordagens baseadas apenas em instruções ao modelo, com sobrecarga operacional aceitável. Complementarmente, a auditoria longitudinal por usuário, com orçamento de agregação por classe de sensibilidade, detecta ou bloqueia a reconstrução de informação protegida a partir de respostas obtidas em sessões distintas.'],

  ['h2', '6. Contribuição esperada e perspectiva de atuação'],
  ['p', 'A contribuição científica é um modelo de ameaças e uma arquitetura de referência para controle de acesso refinado em assistentes com RAG, que inclui a inferência por agregação entre sessões, avaliados experimentalmente contra ataques. A contribuição tecnológica é um protótipo auto-hospedado e um modelo de políticas reutilizável em outros domínios. Para a UnB, o resultado é uma ferramenta de apoio à equipe de DBAs com governança, rastreabilidade e conformidade à LGPD, que pode ser estendida a outras áreas da STI.'],
  ['p', '**[REVISAR: perspectiva de atuação, ajuste ao seu plano.]** Após o doutorado, pretendo continuar na STI levando esses resultados para a governança do uso de IA na universidade: apoiar a definição de políticas de uso seguro de modelos de linguagem, orientar outras equipes na adoção de assistentes com controle de acesso e auditoria, e colaborar com o PPCA em projetos aplicados que aproximem a pesquisa em cibersegurança dos problemas reais da administração pública.'],
];

(async () => {
  const doc = makeDoc({ body, title: 'Texto de Apresentação de Candidatura' });
  await save(doc, process.argv[2] || 'apresentacao.docx');
})();
