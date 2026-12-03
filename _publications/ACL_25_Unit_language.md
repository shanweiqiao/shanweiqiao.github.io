---
title: "[Co-author] Leveraging Unit Language Guidance to Advance Speech Modeling in Textless Speech-to-Speech Translation"
collection: publications
category: conferences
permalink: /publication/ACL_25_Unit_language
excerpt: 'We propose the unit language to overcome the two modeling challenges. The unit language can be considered a text-like representation format, constructed using n-gram language modeling.'
date: 2025-07-01
venue: 'Findings of ACL'
paperurl: 'https://aclanthology.org/2025.findings-acl.75.pdf'
bibtexurl: 'https://aclanthology.org/2025.findings-acl.75.bib'
citation: 'Zhang, Y., Ma, X., Kou, K., et al. (2025). Leveraging Unit Language Guidance to Advance Speech Modeling in Textless Speech-to-Speech Translation. Findings of ACL, 1448–1460.'
---

The success of building textless speech-tospeech translation (S2ST) models has attracted much attention. However, S2ST still faces two main challenges: 1) extracting linguistic features for various speech signals, called crossmodal (CM), and 2) learning alignment of difference languages in long sequences, called cross-lingual (CL). We propose the unit language to overcome the two modeling challenges. The unit language can be considered a text-like representation format, constructed using n-gram language modeling. We implement multi-task learning to utilize the unit language in guiding the speech modeling process. Our initial results reveal a conflict when applying source and target unit languages simultaneously. We propose task prompt modeling to mitigate this conflict. We conduct experiments on four languages of the Voxpupil dataset. Our method demonstrates significant improvements over a strong baseline and achieves performance comparable to models trained with text.
