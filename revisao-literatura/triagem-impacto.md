# Triagem por relevância e impacto — 297 registros do WoS

> Gerada em 14/11/2026 a partir de `dados/wos-2026-11-12-triagem.csv` + métricas do OpenAlex (citações, FWCI, impacto médio do veículo em 2 anos).
> Planilha completa: `dados/wos-2026-11-12-triagem-impacto.csv` · PDFs obtidos: `dados/catalogo-pdfs.csv` · Pendências: `faltantes.md`.
> **Triagem assistida, não decisão final**: a relevância foi atribuída pelo título e pela classificação automática. Confirmar pelo resumo; verificar a fonte antes de citar (regra de `DEFINICOES.md`).

## Método

- **Relevância (0–3)**: 3 = núcleo da tese (LLM em operação de SGBD; controle de acesso/vazamento em RAG); 2,5 = injeção de prompt em agentes com ferramentas e revisões; 2 = envenenamento de RAG; 1,5 = periférico; 0,5 = fora do escopo (ex.: IoT, ensino, CTI).
- **Impacto** = ln(1+citações) + 1,2·ln(1+FWCI) + 1,5·(impacto do veículo/15, limitado a 1). FWCI compara com trabalhos do mesmo ano e área, o que corrige o viés contra artigos de 2026.
- **Pontuação** = 1,6·relevância + impacto.
- **Prioridade A**: relevância ≥ 2,5 com pontuação ≥ 9, relevância 3 com pontuação ≥ 7,5, ou trabalho do núcleo temático (marcado `nucleo=sim`) mesmo com poucas citações. **B**: pontuação ≥ 7 e relevância ≥ 1,5. **C**: demais.

Resultado: **56 A**, 56 B, 185 C. Dos 56 A, 26 têm PDF aberto direto; 120 PDFs abertos no total (todas as prioridades).

## 1. LLM na administração e operação de bancos de dados

| # | Ano | Primeiro autor | Título | Veículo | Cit. | FWCI | PDF aberto |
|---|---|---|---|---|---|---|---|
| 3 | 2024 | Pan | Survey of vector database management systems | Vldb Journal | 302 | 75.9 | sim |
| 6 | 2024 | Zhou | D-Bot: Database Diagnosis System using Large Language Models | Proceedings Of The Vldb Endowment | 112 | 28.4 | sim |
| 7 | 2024 | Lao | GPTuner: A Manual-Reading Database Tuning System via GPT-Guided Bayesian Optimization | Proceedings Of The Vldb Endowment | 98 | 24.9 | sim |
| 14 | 2025 | Balaka | PNEUMA: Leveraging LLMs for Tabular Data Representation and Retrieval in an End-to-End System | Proceedings Of The Acm On Management Of Data | 30 | 17.3 | sim |
| 15 | 2024 | Li | LLM for Data Management | Proceedings Of The Vldb Endowment | 60 | 6.2 | não |
| 17 | 2025 | Chen | Automatic Database Configuration Debugging using Retrieval-Augmented Language Models | Proceedings Of The Acm On Management Of Data | 22 | 12.7 | sim |
| 18 | 2025 | Lao | GPTuner: An LLM-Based Database Tuning System | Sigmod Record | 27 | 15.6 | sim |
| 22 | 2026 | Zhang | Why Database Manuals Are Not Enough: Efficient and Reliable Configuration Tuning for DBMSs via Code-Driven LLM Agents | Proceedings Of The Vldb Endowment | 6 | 21.4 | sim |
| 37 | 2026 | Zhang | This is Going to Sound Crazy, But What If We Used Large Language Models to Boost Automatic Database Tuning Algorithms By Leveraging Prior History? We Will Find Better Configurations More Quickly Than Retraining From Scratch! | Proceedings Of The Acm On Management Of Data | 4 | 14.2 | não |
| 40 | 2026 | Bagui | Large Language Models in Database Management System Optimization: A Survey | Acm Transactions On Intelligent Systems And T | 2 | 7.1 | não |
| 44 | 2025 | Fathollahzadeh | CatDB: Data-catalog-guided, LLM-based Generation of Data-centric ML Pipelines | Proceedings Of The Vldb Endowment | 11 | 2.7 | não |
| 48 | 2026 | Wang | Evaluating the Practical Effectiveness of LLM-Driven Index Tuning on Microsoft SQL Server | Proceedings Of The Vldb Endowment | 3 | 7.2 | sim |
| 57 | 2025 | Li | AgentTune: An Agent-Based Large Language Model Framework for Database Knob Tuning | Proceedings Of The Acm On Management Of Data | 6 | 3.5 | sim |
| 60 | 2024 | Giannakouris | Demonstrating λ-Tune: Exploiting Large Language Models for Workload-Adaptive Database System Tuning | Companion Of The 2024 International Conferenc | 11 | 2.5 | não |
| 64 | 2024 | Lao | A Demonstration of GPTuner: A GPT-Based Manual-Reading Database Tuning System | Companion Of The 2024 International Conferenc | 10 | 2.3 | não |
| 68 | 2025 | Yan | MCTUNER: Spatial Decomposition-Enhanced Database Tuning via LLM-Guided Exploration | Proceedings Of The Acm On Management Of Data | 5 | 2.9 | sim |
| 71 | 2025 | Wang | ANDROMEDA: Debugging Database Performance Issues with Retrieval-Augmented Large Language Models | Companion Of The 2025 International Conferenc | 6 | 3.2 | não |
| 78 | 2024 | Fan | LATuner: An LLM-Enhanced Database Tuning System Based on Adaptive Surrogate Model | Machine Learning And Knowledge Discovery In D | 8 | 1.8 | não |
| 93 | 2025 | Xiong | ResilioMate: A Resilient Multi-Agent Task Executing Framework for Enhancing Small Language Models | Ieee Access | 4 | 1.0 | não |
| 124 | 2025 | Shahab | Resilient LLM-DBMS Pipelines via Event-Driven Fallback Orchestration | 2025 Ieee International Conference On Collabo | 2 | 1.1 | não |
| 150 | 2025 | Sun | D-Bot: An LLM-Powered DBA Copilot | Companion Of The 2025 International Conferenc | 1 | 0.5 | não |
| 156 | 2026 | Liu | SafeNLIDB: A Privacy-Preserving Safety Alignment Framework for LLM-based Natural Language Database Interfaces | Fortieth Aaai Conference On Artificial Intell | 3 | 0.0 | sim |
| 174 | 2024 | Xie | Data Security Protection and Analysis of ERP System Based on NL2SQL with Large Language Model and Encrypted Database | 2024 7Th International Conference On Big Data | 1 | 0.2 | não |
| 180 | 2026 | Chen | DBAgent: An RL-Based Agent for Autonomous Database Operations and Maintenance | Proceedings Of The Vldb Endowment | 0 | 0.0 | não |
| 200 | 2024 | Zhong | DBPrompt: A Database Anomaly Operation Detection and Analysis via Prompt Learning | Advanced Intelligent Computing Technology And | 0 | 0.0 | não |
| 211 | 2025 | Zheng | Research on Automatic Government Data Cataloging System Based on Data Architecture and Local Large Language Model: A Case Study of Suining City | 2025 8Th International Conference On Artifici | 0 | 0.0 | não |

## 2. Controle de acesso e vazamento em RAG

| # | Ano | Primeiro autor | Título | Veículo | Cit. | FWCI | PDF aberto |
|---|---|---|---|---|---|---|---|
| 9 | 2024 | Zeng | The Good and The Bad: Exploring Privacy Issues in Retrieval-Augmented Generation (RAG) | Findings Of The Association For Computational | 151 | 22.9 | sim |
| 12 | 2025 | Di Maio | Pirates of the RAG: Adaptively Attacking LLMs to Leak Knowledge Bases | Ecai 2025 | 28 | 36.4 | não |
| 13 | 2026 | Al Masoud | SD-RAG: A framework for secure selective disclosure in retrieval-augmented generation against single-turn prompt-leaking attacks | Expert Systems With Applications | 17 | 23.7 | não |
| 25 | 2025 | Liu | Mask-based Membership Inference Attacks for Retrieval-Augmented Generation | Proceedings Of The Acm Web Conference 2025, W | 26 | 9.2 | sim |
| 26 | 2025 | Byun | Secure Multifaceted-RAG: Hybrid Knowledge Retrieval with Security Filtering | Information | 19 | 4.6 | sim |
| 27 | 2025 | Ammann | Securing RAG: A Risk Assessment and Mitigation Framework | 2025 Ieee Swiss Conference On Data Science, S | 23 | 8.1 | sim |
| 28 | 2025 | Naseh | Riddle Me This! Stealthy Membership Inference for Retrieval-Augmented Generation | Proceedings Of The 2025 Acm Sigsac Conference | 27 | 9.5 | não |
| 31 | 2025 | Arzanipour | RAG Security and Privacy: Formalizing the Threat Model and Attack Surface | 2025 Ieee International Conference On Data Mi | 20 | 7.0 | sim |
| 41 | 2025 | Jeong | Permission-Aware RAG: Identity and Access Management (IAM)-Based Access Filtering in Multi-Resource Environments | Ieee Access | 11 | 3.3 | não |
| 43 | 2025 | Grislain | RAG with Differential Privacy | 2025 Ieee Conference On Artificial Intelligen | 20 | 7.0 | sim |
| 46 | 2026 | He | External Data Extraction Attacks Against Retrieval-Augmented Large Language Models | Ieee Transactions On Information Forensics An | 4 | 5.6 | sim |
| 59 | 2025 | Castagnaro | The Hidden Threat in Plain Text: Attacking RAG Data Loaders | Proceedings Of The 18Th Acm Workshop On Artif | 13 | 4.6 | não |
| 69 | 2026 | Martinelli | Towards Secure Retrieval-Augmented Generation: Preventing LLM Data Leaks with RBAC | Intelligent Systems, Bracis 2025, Pt Iv | 4 | 5.2 | não |
| 79 | 2026 | Arceo | Securing the Agent: Vendor-Neutral, Multitenant Enterprise Retrieval and Tool Use | Proceedings Of The Acm Conference On Ai And A | 3 | 3.9 | não |
| 84 | 2025 | Vonderhaar | Surveying the RAG Attack Surface and Defenses: Protecting Sensitive Company Data | 2025 Ieee International Conference On Artific | 6 | 2.1 | não |
| 202 | 2026 | Boratto | Confidential Retrieval-Augmented Generation in Educational Contexts | Artificial Intelligence With And For Learning | 0 | 0.0 | não |
| 204 | 2026 | Rasul | Information Flow Control for Retrieval-Augmented LLM Chatbots | Data And Applications Security And Privacy Xl | 0 | 0.0 | não |

## 3. Injeção de prompt e agentes com ferramentas

| # | Ano | Primeiro autor | Título | Veículo | Cit. | FWCI | PDF aberto |
|---|---|---|---|---|---|---|---|
| 1 | 2023 | Abdelnabi | Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection | Proceedings Of The 16Th Acm Workshop On Artif | 1946 | 213.9 | sim |
| 2 | 2025 | Yi | Benchmarking and Defending Against Indirect Prompt Injection Attacks on Large Language Models | Proceedings Of The 31St Acm Sigkdd Conference | 415 | 129.2 | não |
| 4 | 2025 | Chen | SecAlign: Defending Against Prompt Injection with Preference Optimization | Proceedings Of The 2025 Acm Sigsac Conference | 202 | 69.0 | não |
| 5 | 2026 | Gulyamov | Prompt Injection Attacks in Large Language Models and AI Agent Systems: A Comprehensive Review of Vulnerabilities, Attack Vectors, and Defense Mechanisms | Information | 69 | 96.4 | sim |
| 8 | 2025 | Liu | DataSentinel: A Game-Theoretic Detection of Prompt Injection Attacks | 2025 Ieee Symposium On Security And Privacy,  | 87 | 30.7 | sim |
| 10 | 2025 | Jia | The Task Shield: Enforcing Task Alignment to Defend Against Indirect Prompt Injection in LLM Agents | Proceedings Of The 63Rd Annual Meeting Of The | 100 | 35.2 | sim |
| 11 | 2026 | Huang | Model Context Protocol Threat Modeling and Analysis of Vulnerabilities to Prompt Injection with Tool Poisoning | Journal Of Cybersecurity And Privacy | 35 | 47.5 | sim |
| 19 | 2025 | Chen | Can Indirect Prompt Injection Attacks Be Detected and Removed? | Proceedings Of The 63Rd Annual Meeting Of The | 56 | 19.8 | sim |
| 21 | 2025 | An | IPIGUARD: A Novel Tool Dependency Graph-Based Defense Against Indirect Prompt Injection in LLM Agents | Proceedings Of The 2025 Conference On Empiric | 49 | 17.3 | sim |
| 24 | 2026 | Damacena Duarte | A Systematic Review of Prompt Injection Attacks on Large Language Models: Trends, Taxonomy, Evaluation, Defenses, and Opportunities | Ieee Access | 24 | 11.7 | não |
| 34 | 2024 | Debenedetti | AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents | Advances In Neural Information Processing Sys | 630 | 0.0 | sim |
| 62 | 2026 | Khan | Evaluating Indirect Prompt Injection Defenses in Tool-Using LLM Agents: Security, Utility, and Replication | Computers | 5 | 7.0 | não |

## 4. Outros com prioridade A

| # | Ano | Primeiro autor | Título | Cit. | PDF aberto |
|---|---|---|---|---|---|
| 61 | 2026 | Zhuhadar | PromptSentinel-X: A Leakage-Aware and Context-Aware Framework for Prompt-Injection Detection in Large Language Model-Powered Web Agents | 3 | não |

## Situação dos PDFs (16/11/2026)

Dos 112 artigos de prioridade A e B, **105** foram obtidos em versão final publicada e estão catalogados em `dados/catalogo-pdfs.csv`, com o estrato Qualis do veículo. Os 7 restantes estão em `faltantes.md`, marcados como indisponíveis.

## Observações

- *LLM As DBA* (Zhou, Li e Liu, arXiv:2308.05481) não está no WoS; o preprint está em `artigos/`; a versão publicada é o D-Bot (PVLDB 2024, #6).
- Há duplicatas a resolver pelo critério EX4: GPTuner (PVLDB 2024 × SIGMOD Record 2025 × demonstração SIGMOD 2024) e D-Bot (PVLDB 2024 × DBA Copilot SIGMOD 2025); CatDB (PVLDB × demonstração).
- Os PDFs de prioridade A e as revisões sistemáticas de injeção de prompt são a base sugerida para a seção de Revisão da Literatura do pré-projeto.
