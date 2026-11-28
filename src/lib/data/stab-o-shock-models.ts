import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Stab-O-Shock". */
export const stabOShockModelDetails: Record<string, ModelDetails> = {
  "stab-o-shock": {
    intro: [
      "Desenvolvidos pela Stabilus, os Stab-o-shock são dispositivos hidráulicos, pressurizados ou não, que amortecem os movimentos de forma controlada.",
      "São usados como controladores de velocidade (HD 15, GD 15, HD 24 e GD 29) e como amortecedores de vibração (tipos HD 24/29 BV, MB e TA Damper). Como amortecedores de vibração, transformam a energia cinética gerada no movimento em energia térmica inofensiva, e reduzem paradas bruscas e oscilações de grande amplitude.",
      "Têm design simples e longa vida útil, e existem em dois tipos básicos: tração ou compressão. As forças de amortecimento dependem sempre da velocidade da haste.",
    ],
    highlights: [
      { title: "Controladores de velocidade", text: "Séries HD 15, GD 15, HD 24 e GD 29." },
      { title: "Amortecedores de vibração", text: "Tipos HD 24/29 BV, MB e TA Damper." },
      { title: "Energia cinética em calor", text: "A energia do movimento vira energia térmica inofensiva." },
      { title: "Design simples e longa vida útil", text: "Poucos componentes e operação confiável." },
      { title: "Tração ou compressão", text: "Dois tipos básicos de funcionamento." },
    ],
    keyFacts: [
      { label: "HD 15 / GD 15", value: "força de amortecimento de até 800 N" },
      { label: "HD 24/29 e GD 24/29", value: "força de amortecimento de até 9.000 N" },
      { label: "HD 24/29 BV", value: "até 9.000 N na tração e até 2.000 N na compressão" },
      { label: "TA Damper", value: "até 3.000 N, na tração e na compressão" },
      { label: "Força de amortecimento", value: "depende sempre da velocidade da haste" },
    ],
    optionsTitle: "Variações do produto",
    options: [
      "Stab-o-shoc HD 15: sentido de montagem específico, amortecimento para forças baixas (até 800 N)",
      "Stab-o-shoc GD 15: sentido de montagem específico, forças baixas, com força de extensão adicional (até 800 N)",
      "Stab-o-shoc GD 15 SP: sem sentido de montagem específico, forças baixas, com transmissão positiva de força nos dois sentidos e força de extensão adicional",
      "Stab-o-shoc HD 24/29: sentido de montagem específico, forças altas (até 9.000 N)",
      "Stab-o-shoc GD 24/29: sentido de montagem específico, forças altas (até 9.000 N), com força de extensão adicional",
      "Stab-o-shoc GD 24/29 SP: sem sentido de montagem específico, pistões separados, forças altas, com transmissão positiva de força nos dois sentidos e força de extensão adicional",
      "Stab-o-shoc GD 15 SP (vibração): pistão separado, para vibrações horizontais e forças leves",
      "Stab-o-shoc HD 24/29 BV: forças altas e montagem vertical",
      "Stab-o-shoc HD 24/29 MB: amortecedor padrão com válvula inferior e diafragma, para forças altas e montagem em qualquer posição",
      "Stab-o-shoc TA 20: amortecedor padrão para espaços compactos e montagem em qualquer posição",
      "Stab-o-shoc TA 30: para espaços compactos e montagem em qualquer posição",
      "Stab-o-shoc TA 40: para espaços compactos e montagem em qualquer posição",
    ],
    why: {
      title: "Aplicações industriais típicas",
      items: [
        "Tambores de lavadoras",
        "Redução da vibração gerada em processos dinâmicos",
        "Amortecimento de portas e tampas de passagem e superiores",
      ],
    },
    pdfs: [
      {
        name: "HD 24-29 BV e HD 24 MB",
        href: "/downloads/stab-o-shock-hd24-29-bv-hd24-mb.pdf",
        note: "PDF em inglês com a visão geral dos amortecedores HD 24/29 BV e HD 24 MB.",
      },
      {
        name: "Matriz de seleção",
        href: "/downloads/stab-o-shock-matriz-selecao.pdf",
        note: "Matriz de visão geral e seleção dos modelos (PDF em português).",
      },
      {
        name: "HD e GD 15",
        href: "/downloads/stab-o-shock-hd-gd-15.pdf",
        note: "PDF em inglês com a visão geral das séries HD 15 e GD 15.",
      },
      {
        name: "HD e GD 24-29",
        href: "/downloads/stab-o-shock-hd-gd-24-29.pdf",
        note: "PDF em inglês com a visão geral das séries HD e GD 24/29.",
      },
      {
        name: "TA Damper",
        href: "/downloads/stab-o-shock-ta-damper.pdf",
        note: "PDF em inglês com a visão geral do TA Damper.",
      },
      {
        name: "Catálogo completo",
        href: "/downloads/stab-o-shock-catalogo-completo.pdf",
        note: "Catálogo completo de amortecedores hidráulicos a óleo, com 13 páginas (PDF em inglês).",
      },
    ],
    cta: {
      title: "Precisa de um Stab-o-shock?",
      text: "Informe a força, a velocidade da haste, o curso e a posição de montagem. A equipe técnica indica o modelo.",
    },
  },
};
