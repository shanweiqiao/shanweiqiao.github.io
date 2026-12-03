---
title: "SPRI: SVD-Partitioned Residual Initialization for Data-Constrained MoE Upcycling in Speech-to-Text Translation"
collection: publications
category: conferences
permalink: /publication/EMNLP_26_SPRI
excerpt: 'SPRI initializes diverse routed experts from a pretrained speech model to improve multilingual speech translation with limited supervised data.'
date: 2026-10-01
venue: 'EMNLP Main'
paperurl: 'https://aclanthology.org/2026.emnlp-main.2047.pdf'
bibtexurl: 'https://aclanthology.org/2026.emnlp-main.2047.bib'
citation: 'Shan, W., Mao, R., Li, Y., et al. (2026). SPRI: SVD-Partitioned Residual Initialization for Data-Constrained MoE Upcycling in Speech-to-Text Translation. EMNLP, 46645–46661.'
---

I am the first author. We study how to upcycle a pretrained dense speech model into a mixture of experts using limited supervised data. SPRI derives residual weights from the singular-value components of a pretrained feed-forward network and uses different components to initialize the routed experts. A two-stage training strategy stabilizes adaptation.

Across 15 English-to-other-language directions on CoVoST2, SPRI improved average BLEU by 2.58 points and COMET by 3.32 points over a fully fine-tuned dense model. [Conference paper](https://aclanthology.org/2026.emnlp-main.2047/) · [Code](https://github.com/shanweiqiao/SPRI) · [Project details](https://shanweiqiao.github.io/information-board/projects/spri/)
