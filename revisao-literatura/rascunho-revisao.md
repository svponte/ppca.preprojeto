# Rascunho: Revisão da Literatura (pré-projeto)

> Trechos em redação para a seção de Revisão da Literatura. Cada citação deve ter a fonte conferida antes de ir para o texto final, e o texto não usa travessão (regras de `DEFINICOES.md`).

## Abertura: da arquitetura à organização

Vaswani et al. (2017) propuseram o Transformer, uma arquitetura baseada exclusivamente em mecanismos de atenção, sem recorrência nem convoluções. O trabalho lançou as bases dos grandes modelos de linguagem (LLMs) que hoje sustentam assistentes, agentes autônomos e sistemas de geração aumentada por recuperação (RAG). O alcance daquela proposta só ficou claro anos depois, e é justamente por isso que convém acompanhar, desde cedo, os trabalhos que procuram antecipar a próxima onda de impacto.

Nessa linha, Imas, Koh e Legg (2026), em artigo ainda sem revisão por pares, deslocam a pergunta da capacidade técnica dos modelos para o seu efeito sobre as organizações. Em um modelo teórico de como agentes humanos e de IA se distribuem entre firmas concorrentes, os autores distinguem *competência*, que eleva o nível de produtividade, de *coordenação*, que determina como a produtividade escala com o tamanho da organização. O resultado central é que avanços na coordenação entre agentes de IA podem romper o limite tradicional ao tamanho das firmas e provocar uma transição abrupta para organizações grandes e intensivas em IA. Os próprios autores ressalvam que esses cenários decorrem das hipóteses do modelo e não constituem previsões empíricas.

Se o primeiro trabalho apresentou a tecnologia que tornou os LLMs possíveis, o segundo chama atenção para onde pode estar o próximo impacto: a entrada de agentes de IA, com autonomia crescente, no interior das organizações e da sua operação. Para esta pesquisa, a consequência é direta. À medida que agentes de IA passam a operar a infraestrutura das instituições, controlar o que cada agente pode ver e fazer, e auditar o que fez, deixa de ser detalhe de implementação e passa a ser requisito central de cibersegurança.

### Referências deste trecho

IMAS, Alex; KOH, Andrew; LEGG, Shane. **Organizing intelligence**. [S. l.]: Google DeepMind, 31 out. 2026. Working paper. arXiv:2611.05417 [econ.TH]. Disponível em: https://arxiv.org/abs/2611.05417. Acesso em: 19 nov. 2026.

VASWANI, Ashish; SHAZEER, Noam; PARMAR, Niki; USZKOREIT, Jakob; JONES, Llion; GOMEZ, Aidan N.; KAISER, Łukasz; POLOSUKHIN, Illia. Attention is all you need. In: CONFERENCE ON NEURAL INFORMATION PROCESSING SYSTEMS (NIPS), 31., 2017, Long Beach. **Advances in Neural Information Processing Systems 30**. [S. l.]: Curran Associates, 2017. Disponível em: https://papers.nips.cc/paper/7181-attention-is-all-you-need.pdf.

### Notas de verificação

- **Vaswani et al.** (conferido em 04/12/2026 no PDF dos anais, `artigos/A1/X01_...`): autores e ordem, arquitetura "based solely on attention mechanisms, dispensing with recurrence and convolutions entirely", 28,4 BLEU (inglês-alemão) e 41,0 BLEU (inglês-francês). O arXiv v7 traz 41,8 no segundo caso: ao citar números, usar os da versão dos anais. O PDF dos anais não traz numeração de páginas.
- **Imas, Koh e Legg** (conferido em 04/12/2026 no PDF, arXiv v1 de 31/10/2026, `artigos/_nao_finais/X02_...`): autoria, afiliação (Google DeepMind), distinção competência × coordenação, ruptura do "Coasean ceiling" e transição de fase para firmas grandes e intensivas em IA. A ressalva está na nota 1 ("these scenarios are not empirical forecasts but outcomes based on the model's assumptions") e é repetida na seção 5. É working paper sem revisão por pares, citado como **exceção explícita** à regra de usar só versões publicadas; antes da submissão, verificar se saiu versão publicada.
- **Ponte possível com a seção de falhas de segurança**: os autores chamam de *mosaic intelligence* a combinação de capacidades heterogêneas de humanos em equipes. O termo ecoa a "teoria do mosaico" (POZEN, 2005) usada no detalhamento da inferência por agregação, mas o sentido é outro (composição de equipes, não agregação de informação). Se usar a coincidência, deixar a diferença explícita.

### Observações de revisão (04/12/2026)

1. **Afirmação sem fonte retirada**: a primeira frase dizia que "poucos trabalhos tiveram impacto comparável" ao de Vaswani et al. Um avaliador pode pedir evidência. A versão atual descreve o trabalho e deixa o impacto implícito.
2. **Peso de um working paper na abertura**: o Anexo IV dá 15 pontos à "atualidade e relevância da revisão da literatura", e o pré-projeto tem de 8 a 12 páginas. Abrir com um modelo econômico ainda não revisado ocupa espaço que poderia mostrar os trabalhos centrais do eixo (segurança de RAG, injeção de prompt, controle de acesso, LLM em bancos de dados). Sugestão: reduzir a abertura a um parágrafo e passar logo à literatura da busca no Web of Science.
3. **Travessões** retirados dos títulos.
