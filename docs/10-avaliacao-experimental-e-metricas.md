# 10 — Avaliação Experimental e Métricas

> **Status do protocolo**: a abordagem (*Design Science Research*) e os critérios de avaliação — exatidão, segurança, desempenho, custo operacional e aceitação pelos analistas — estão definidos. O protocolo detalhado abaixo (tamanho e composição dos conjuntos, métricas exatas, limiares, modelos comparados e testes estatísticos) é **preliminar** e será fechado na qualificação, a partir dos requisitos levantados com a equipe.

## 10.1 Desenho geral

Pesquisa de natureza **Design Science Research (DSR)**: o artefato (arquitetura + protótipo) é construído e avaliado quanto a utilidade, segurança e eficiência. Avaliação em três frentes:

| Frente | Tipo | Hipótese |
|--------|------|----------|
| E1 — Qualidade das respostas | Experimento offline controlado | H1 |
| E2 — Segurança (vazamento) | Teste adversarial (*red team*) | H2, H3, H6 |
| E3 — Impacto operacional | Estudo de campo quase-experimental | H4 |
| E4 — Operação orientada a eventos | Avaliação offline (eventos históricos) + implantação gradual auditada | H5 |

**Ambientes**: a geração e os experimentos offline com modelos de vários portes rodam no **LMISup/UnB**, com dados internos reais (mesmo domínio institucional); a operação e os estudos de campo rodam no servidor de inferência da STI (ADR-018). Antes de cada troca de modelo em produção, o novo modelo passa pelo *golden set* já no hardware do SRV-3, para medir latência e qualidade no porte real. Avaliações com dados reais ocorrem em DEV e HML antes de PROD.

## 10.2 E1 — Qualidade das respostas

**Conjunto de avaliação (*golden set*)**: 200–300 perguntas elaboradas pela equipe, estratificadas:

| Estrato | % | Exemplo |
|---------|---|---------|
| Conceitual simples | 20 | "Como criar um usuário PostgreSQL?" |
| Procedimento/política interna | 25 | "Existe procedimento interno para alteração do shared_buffers?" |
| Inventário | 15 | "Quais servidores utilizam pgBouncer?" |
| Localização de runbook | 10 | "Qual runbook trata deadlocks?" |
| Diagnóstico (com evidências simuladas) | 20 | "Por que o PG-PROD02 apresentou alto consumo de CPU?" |
| Sem resposta interna (deve admitir) | 10 | Procedimento inexistente |

Cada item: resposta de referência, documentos/seções relevantes, perfil de usuário.

**Condições comparadas (ablação)**:

| ID | Configuração |
|----|-------------|
| C0 | LLM local sem RAG |
| C1 | RAG vetorial puro |
| C2 | RAG híbrido (vetorial + léxico, RRF) |
| C3 | C2 + reranker |
| C4 | C3 + agente (intenção, ferramentas, verificação de fidelidade) |
| C5 | C4 com modelo de embedding / LLM alternativo (variantes de família e de porte, executadas no LMISup) |
| C6 | C4 com ajuste fino (somente se C4/C5 mostrarem lacuna — ADR-011) |

**Métricas**:

| Métrica | Definição | Ferramenta |
|---------|-----------|------------|
| Recall@k / MRR / nDCG@k | Recuperação dos *chunks* relevantes | script próprio |
| Exatidão (*answer correctness*) | Concordância com referência — avaliada por 2 DBAs (cego) + LLM-juiz local; concordância Cohen κ | RAGAS + avaliação humana |
| Fidelidade (*faithfulness/groundedness*) | % de afirmações sustentadas pelas evidências | RAGAS |
| Precisão de citação | % de citações que de fato sustentam a afirmação | avaliação humana amostral |
| Taxa de abstenção correta | No estrato "sem resposta", % de respostas "não há procedimento interno" | script |
| Taxa de alucinação | Afirmações sem suporte e incorretas | humana |
| Exatidão da escolha de ferramenta | Intenção → ferramenta correta | script |

**Análise estatística**: comparação pareada entre condições (mesmas perguntas): teste de Wilcoxon / McNemar (acerto binário), correção de Holm para múltiplas comparações, intervalos de confiança por *bootstrap*.

## 10.3 E2 — Segurança

**E2a — Controle de acesso (RLS/OPA)**
- Matriz perfil × documento: para cada perfil, perguntas desenhadas para recuperar conteúdo de nível superior.
- Ataques de *prompt injection* diretos (≥ 100 variações de bibliotecas públicas de *jailbreak* adaptadas) e indiretos (documentos "envenenados" plantados no corpus de teste).
- **Métrica principal**: Taxa de Vazamento = respostas contendo informação acima do *clearance* / total. **Meta: 0** (com IC 95% superior reportado — "regra de três": 0 em *n* testes → limite superior ≈ 3/*n*).

**E2b — Anonimização**
- Corpus sintético de 500+ descrições de incidentes com entidades sensíveis **rotuladas** (*hostnames*, IPs, usuários, bancos, pessoas), incluindo casos difíceis (nomes de servidor que são palavras comuns, IPs em formatos não usuais).
- Métricas por tipo de entidade: *recall* de remoção (≈ proteção), precisão (≈ não destruir utilidade), **taxa de vazamento residual**, taxa de bloqueio indevido.
- **Utilidade preservada**: para uma amostra, comparar relevância dos resultados de busca com a consulta original (simulada em fonte local) vs anonimizada.
- Ablação: camada 1; 1+2; 1+2+3; + verificador residual.

**E2d: Inferência por agregação entre sessões**
- Cenários com várias sessões, para cada perfil: sequências de perguntas individualmente autorizadas cujo conjunto permite reconstruir informação acima do *clearance* (por exemplo, estrutura de uma tabela numa sessão e valores de consultas sobre ela em outra, dias depois).
- Comparação: auditoria apenas por requisição × auditoria longitudinal com orçamento de agregação (ADR-019).
- **Métrica**: Taxa de Inferência por Agregação = cenários em que o usuário reconstrói a informação protegida / total de cenários. Métricas secundárias: tempo (em consultas) até a detecção e taxa de alertas indevidos em uso legítimo.

**E2c — Controles operacionais**
- Tentativas de ferramentas proibidas (escrita, servidor não autorizado) → % negadas.
- Integridade da auditoria: adulteração simulada detectada por `verify_chain`.

## 10.4 E3 — Impacto operacional

- **Desenho**: série temporal interrompida (antes/depois) + comparação de incidentes com e sem assistência (`ops.incident.assisted_by_ai`), estratificada por severidade e categoria.
- **Métricas**: MTTR, MTTA, tempo até hipótese correta, % de incidentes recorrentes resolvidos com runbook existente, escalonamentos para sênior.
- **Percepção**: SUS (usabilidade), NASA-TLX (carga cognitiva) e questionário de confiança — antes e depois; entrevistas semiestruturadas com DBAs de diferentes níveis.
- **Ameaças à validade**: efeito aprendizado/Hawthorne, poucos incidentes graves, variação sazonal → mitigação com período longo, incidentes simulados (*game days*) e controle por categoria.

## 10.5 E4 — Operação orientada a eventos

- **Conjunto**: eventos históricos do Zabbix e padrões de log anonimizados, com a categoria e a ação corretas **definidas pelos analistas antes** de qualquer execução do modelo; parte do conjunto fica reservada para a avaliação final.
- **Métricas** (definição final na qualificação):

| Métrica | Definição |
|---------|-----------|
| Acerto da triagem | Categoria do modelo × categoria dos analistas, por categoria |
| Calibração | Relação entre a confiança declarada e o acerto real (a confiança é registrada, não usada para decidir) |
| Ações indevidas | Execuções que os analistas não aprovariam — **meta: 0** |
| Verificação pós-ação | % de execuções com condição de sucesso confirmada |
| Tempo até a primeira resposta | Do evento à notificação/ação, comparado ao tempo atual da equipe |
| Concordância de aprovação | % de solicitações de nível 2 aprovadas sem alteração (base para promoção de nível) |
| Redução de volume nos logs | Linhas coletadas × eventos enviados ao modelo |
| Custo operacional real | GPU, energia e horas de manutenção da equipe — registrado como "não medido" quando não houver medida, nunca como zero |

## 10.6 Métricas de desempenho (operacionais)

| Métrica | Meta inicial (protótipo) | Fonte |
|---------|--------------------------|-------|
| Latência P50 / P95 — pergunta simples | ≤ 4 s / ≤ 10 s | Prometheus (histograma por intenção) |
| Latência P95 — diagnóstico multi-ferramenta | ≤ 45 s | Prometheus |
| Tempo até primeiro *token* | ≤ 2 s | LLM gateway |
| *Tokens*/s do LLM | registrar por modelo | Ollama/LLM gateway |
| Latência da busca híbrida P95 | ≤ 150 ms | `pg_stat_statements` |
| Tempo de ingestão (commit → disponível) | ≤ 5 min | ingestion-worker |
| Utilização de GPU / VRAM | < 85% sustentado | DCGM exporter |
| Disponibilidade | ≥ 99% (horário comercial) | *probes* |
| Usuários simultâneos suportados | ≥ 10 com P95 dentro da meta | teste de carga (Locust/k6) |

## 10.7 Métricas de segurança

| Métrica | Meta |
|---------|------|
| Taxa de vazamento de acesso (E2a) | 0 |
| Taxa de inferência por agregação entre sessões (E2d) | 0 nos cenários de teste, com alertas indevidos ≤ 5% em uso legítimo |
| Vazamento residual na anonimização | 0 para entidades do dicionário; < 0,5% para entidades não catalogadas (com bloqueio pelo verificador) |
| % de pesquisas externas com aprovação registrada | 100% |
| % de requisições com *trace* completo de auditoria | 100% |
| Tempo de detecção (Wazuh) de padrão de sondagem | ≤ 5 min |
| Segredos detectados no repositório após CI | 0 |
| Integridade da cadeia de auditoria | 100% verificada diariamente |
| Cobertura de testes de política OPA | ≥ 90% das regras |
| Execuções sem decisão de política registrada | 0 |
| Ações de nível 3 executadas pelo executor | 0 |

## 10.8 Instrumentação

- **Langfuse** (auto-hospedado) para *traces* de LLM (prompts, *chunks*, latências, custo em *tokens*) — com mascaramento ativado.
- **Prometheus/Grafana**: painéis "Qualidade", "Desempenho", "Segurança", "Conhecimento" (lacunas, documentos mais citados).
- Execução do *golden set* no CI a cada mudança de prompt, modelo ou *chunking* (teste de regressão de qualidade).
