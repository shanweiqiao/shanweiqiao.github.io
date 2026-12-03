---
permalink: /
title: "单韦乔 · Weiqiao Shan"
excerpt: "单韦乔的学术主页。研究语音大模型、条件计算与机器翻译。"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

我在东北大学计算机科学与工程学院攻读计算机科学与技术博士学位，研究方向是**语音大模型、条件计算与机器翻译**。我关注如何在数据和计算预算有限时提升语音模型的理解与翻译能力，近期工作涉及混合专家（MoE）、音频多编码器融合和 Transformer 早退。

I am a PhD candidate in Computer Science and Technology at Northeastern University, China. I study speech language models, conditional computation, and machine translation. My recent work includes mixture-of-experts upcycling for speech translation, task-aware audio encoder fusion, and early exit in Transformers.

## Recent Updates · 近期动态

- **2026.10** 两篇论文发表于 EMNLP 2026 Main。我是 **SPRI** 的第一作者，也是 **When Scaling Fails** 的合作作者。 [SPRI](https://aclanthology.org/2026.emnlp-main.2047/) · [When Scaling Fails](https://aclanthology.org/2026.emnlp-main.495/)
- **2025.11** 第一作者论文 **PaM** 发表于 EMNLP 2025 Main，研究如何按任务选择音频编码器。 [论文](https://aclanthology.org/2025.emnlp-main.974/)
- **2025.04** 第一作者论文 **Optimizing Speech Multi-View Feature Fusion through Conditional Computation** 发表于 IEEE ICASSP 2025。 [论文](https://doi.org/10.1109/ICASSP49660.2025.10890091)

## Selected Research · 代表工作

- **语音翻译与 MoE。** SPRI 保留原有稠密前馈网络作为共享专家，对权重做奇异值分解，为路由专家分配不同的谱分量，面向语音到文本翻译的低数据场景。 [项目详情](https://shanweiqiao.github.io/information-board/projects/spri/) · [代码](https://github.com/shanweiqiao/SPRI)
- **音频多编码器融合。** PaM 根据任务提示融合不同音频编码器，评测覆盖语音识别、说话人数验证和音频描述。 [项目详情](https://shanweiqiao.github.io/information-board/projects/pam/) · [代码](https://github.com/shanweiqiao/PaM)
- **Transformer 早退。** 研究中间层能否在无联合优化的情况下产生可用预测，以及联合优化如何影响退出层的选择。 [预印本](https://arxiv.org/abs/2412.01455)

[完整论文列表]({{ '/publications/' | relative_url }}) · [ACL Anthology 作者页](https://aclanthology.org/people/weiqiao-shan/)

## Research Experience · 研究经历

- **2026.01–2026.10 · 蚂蚁集团百灵基础模型团队。** 实习期间参与语音理解预训练任务设计，以及结构化音频描述数据的构建与评估。 [Ming-3.0-audio-flash](https://huggingface.co/inclusionAI/Ming-3.0-audio-flash) · [Ming-3.0-audio-tiny](https://huggingface.co/inclusionAI/Ming-3.0-audio-tiny)
- **2024.07–2026.01 · 华为 2012 实验室。** 参与端到端语音识别、语音翻译的多编码器建模，以及训练模型向推理流程的适配。 [实习与教育经历]({{ '/cv/' | relative_url }})

我也在信息板更新项目资料、AI 研究动态和阅读订阅。 [信息板](https://shanweiqiao.github.io/information-board/)
