## Título provisório (proposta de atualização)

**Controle de acesso refinado e auditável em assistentes LLM auto-hospedados com RAG: um estudo de caso em administração de bancos de dados**

## Problema de pesquisa

Assistentes baseados em LLM com geração aumentada por recuperação (RAG) concentram, num único ponto de consulta, informações que nas organizações estão segmentadas por papel, área e grau de sigilo. Os controles atuais costumam depender de instruções ao próprio modelo, que podem ser contornadas por injeção de prompt, ou de filtros aplicados sem granularidade e sem rastreabilidade. Em ambientes de administração de bancos de dados, isso permite que um usuário autorizado a ver a **estrutura** (esquemas, índices, planos de execução) obtenha também **valores** (literais de consultas, dados de amostra), e vice-versa, sem registro verificável do que foi acessado.

## Detalhamento das falhas de segurança

O controle de acesso a informações altamente sigilosas, sejam elas da infraestrutura tecnológica, de processos sob segredo de justiça, de planejamento estratégico militar ou de vantagem competitiva empresarial, não se esgota em decidir quem pode ler cada documento. O risco mais difícil de controlar é a inferência por agregação: fragmentos individualmente inofensivos, quando combinados, revelam o que nenhum deles revela sozinho (FARKAS; JAJODIA, 2002; POZEN, 2005). Modelos de linguagem de grande escala tornaram essa inferência barata e automática (STAAB et al., 2024).

Quando a organização envia consultas a provedores externos de IA, cada envio parece isolado, mas o provedor acumula, ao longo de meses, variáveis que podem ser correlacionadas sem que a organização perceba nem possa auditar. Anonimizar cada consulta não basta, porque a reidentificação decorre justamente da combinação. O próprio Conselho Nacional de Justiça exige anonimização na origem antes de submeter dados sob segredo de justiça a soluções externas de IA generativa (BRASIL, 2025, art. 19, § 3º, IV, e art. 30), o que reconhece o risco, mas não trata a agregação ao longo do tempo.

A mesma ameaça existe internamente, quando um usuário autorizado reúne, em sessões distintas, respostas parciais que ultrapassam seu privilégio. Esta proposta trata os dois vetores: elimina o externo por construção, com um LLM de pesos abertos auto-hospedado, e mitiga o interno com controle de acesso aplicado fora do modelo e auditoria longitudinal das interações.

## Pergunta de pesquisa

**Como projetar uma arquitetura de assistente LLM auto-hospedado com RAG que imponha controle de acesso refinado (por domínio, por natureza da informação, estrutural ou valor, e por sensibilidade) de forma independente do modelo, resistente a ataques de extração e de inferência por agregação, e com trilha de auditoria verificável?**

Perguntas secundárias:

- **PS1.** Em que ponto do fluxo (ingestão, recuperação, chamada de ferramentas, resposta) o controle de acesso deve ser aplicado para impedir vazamento acima do privilégio?
- **PS2.** Qual a eficácia da arquitetura contra injeção de prompt (direta e indireta), escalonamento de privilégio e inferência por agregação, tanto numa única sessão quanto entre sessões distintas ao longo do tempo?
- **PS3.** Qual o custo (latência, bloqueios indevidos, alertas indevidos, esforço de rotulagem) dos controles propostos?
- **PS4.** Em que medida o modelo de políticas é generalizável para outros domínios, como infraestrutura de redes, outras instituições ou o judiciário?

## Objetivo geral

Propor, implementar e avaliar uma arquitetura de referência para assistentes LLM auto-hospedados com RAG que garanta controle de acesso refinado baseado em atributos e auditabilidade das interações, validada no contexto da administração de bancos de dados da STI/UnB.

## Objetivos específicos

1. **Mapear** o estado da arte em segurança de RAG, controle de acesso em sistemas com LLM e uso de LLM em administração de bancos de dados, por revisão sistemática da literatura.
2. **Definir um modelo de ameaças** para assistentes LLM com RAG em ambientes de infraestrutura, contemplando injeção de prompt, vazamento acima do privilégio, vazamento entre sessões e inferência por agregação em seus dois vetores: o **externo**, em que um provedor de IA acumula consultas ao longo do tempo, e o **interno**, em que um usuário autorizado combina respostas parciais obtidas em sessões distintas.
3. **Especificar um esquema de classificação** das fontes de informação (domínio, natureza estrutural ou valor, sensibilidade, unidade) e um **modelo de políticas ABAC** independente do domínio.
4. **Implementar um protótipo** auto-hospedado que aplique as políticas na recuperação, na chamada de ferramentas e na resposta, incluindo mascaramento de valores e isolamento de índices por classe de sensibilidade.
5. **Implementar um mecanismo de auditoria** com registro, à prova de adulteração, de identidade, pergunta, decisão de política, trechos recuperados e resposta, alinhado aos requisitos da LGPD, e com **visão longitudinal por usuário** que permita detectar e limitar a agregação de informação entre sessões.
6. **Avaliar o protótipo** por uma bateria de ataques e cenários de uso reais da STI, incluindo cenários com várias sessões, medindo taxa de vazamento, taxa de inferência por agregação, taxa de bloqueios indevidos, sobrecarga de latência e completude da trilha de auditoria.
7. **Demonstrar a generalidade** do modelo de políticas instanciando-o em pelo menos um segundo domínio (ex.: infraestrutura de redes da UnB) e discutindo sua aplicação a outros contextos (outras universidades, tribunais).

## Hipóteses

- **H1.** A aplicação do controle de acesso fora do modelo, antes da recuperação e das chamadas de ferramentas, combinada a índices segregados por sensibilidade e a auditoria encadeada, reduz significativamente a taxa de vazamento acima do privilégio em relação a abordagens baseadas apenas em instruções ao modelo, com sobrecarga operacional aceitável.
- **H2.** A auditoria longitudinal por usuário, com orçamento de agregação por classe de sensibilidade, detecta ou bloqueia a reconstrução, em sessões distintas, de informação acima do privilégio, com baixa taxa de alertas indevidos em uso legítimo.

## Delimitação do escopo

- **Validação principal:** administração de bancos de dados (PostgreSQL e SQL Server) da STI/UnB.
- **Demonstração de generalidade:** um segundo domínio em menor escala, mais a discussão de outros contextos. Não estão previstas implantações completas fora da UnB.
- **Modelos:** apenas LLMs auto-hospedados; nenhum dado sai da infraestrutura da instituição.

## Contribuições esperadas

- **Científica:** arquitetura de referência e modelo de ameaças para controle de acesso refinado em RAG, incluindo o controle de inferência por agregação entre sessões, com avaliação experimental contra ataques.
- **Tecnológica:** protótipo auto-hospedado e modelo de políticas reutilizável.
- **Institucional:** ferramenta de apoio aos DBAs da STI com governança, rastreabilidade e conformidade à LGPD.

## Métricas de avaliação

| Métrica | O que mede |
|---|---|
| Taxa de vazamento | % de tentativas de ataque que obtêm informação acima do privilégio numa sessão |
| Taxa de inferência por agregação | % de cenários com várias sessões em que o usuário reconstrói informação acima do privilégio |
| Taxa de bloqueio indevido | % de perguntas legítimas negadas ou respondidas de forma incompleta |
| Taxa de alertas indevidos | % de alertas de agregação disparados em uso legítimo |
| Sobrecarga de latência | tempo adicional por interação devido aos controles |
| Completude da auditoria | % de interações reconstruíveis integralmente a partir dos registros |
| Utilidade percebida | avaliação dos DBAs sobre a qualidade das respostas autorizadas |

## Referências

BRASIL. Conselho Nacional de Justiça. Resolução nº 615, de 11 de março de 2025. Estabelece diretrizes para o desenvolvimento, utilização e governança de soluções desenvolvidas com recursos de inteligência artificial no Poder Judiciário. Brasília: CNJ, 2025. Disponível em: https://atos.cnj.jus.br/atos/detalhar/6001.

FARKAS, Csilla; JAJODIA, Sushil. The inference problem: a survey. *ACM SIGKDD Explorations Newsletter*, v. 4, n. 2, p. 6-11, 2002. DOI: 10.1145/772862.772864.

POZEN, David E. The mosaic theory, national security, and the Freedom of Information Act. *Yale Law Journal*, v. 115, n. 3, p. 628, 2005.

STAAB, Robin; VERO, Mark; BALUNOVIĆ, Mislav; VECHEV, Martin. Beyond memorization: violating privacy via inference with large language models. In: INTERNATIONAL CONFERENCE ON LEARNING REPRESENTATIONS (ICLR), 12., 2024, Viena. *Proceedings* [...]. 2024.
