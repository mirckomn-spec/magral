import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Suporte nivelador articulado". */
export const levelerModelDetails: Record<string, ModelDetails> = {
  pnc: {
    intro: [
      "O suporte nivelador PNC tem as mesmas características do PNU, com a vantagem adicional de ter furos para fixação ao piso ou à estrutura.",
      "Como todos os niveladores articulados MAGRAL, permite o nivelamento preciso do equipamento e tem ângulo de articulação de até 15°, para posicionar a máquina em pisos irregulares.",
    ],
    highlights: [
      { title: "Furos de fixação", text: "Pode ser fixado ao piso ou à estrutura." },
      { title: "Articulação de até 15°", text: "Compensa pisos irregulares." },
      { title: "Base de borracha opcional", text: "Versão PNC/A, com borracha de 65/70 Shore." },
      { title: "Aço carbono ou inox", text: "Aço carbono 1020 zincado (F) ou aço inox 304 (I)." },
    ],
    keyFacts: [
      { label: "Diâmetro da base", value: "80 e 100 mm (conforme o PDF)" },
      { label: "Rosca do parafuso", value: "de M12 a M24" },
      { label: "Altura", value: "de 100 a 200 mm" },
      { label: "Material", value: "aço carbono 1020 zincado (F) ou aço inox 304 (I)" },
    ],
    optionsTitle: "Como selecionar",
    options: [
      "Código: PNC [/A, se tiver base de borracha] [diâmetro da base] [rosca do parafuso] [altura] [material]",
      "Exemplo: PNC 100 24 200 F — base de 100 mm, rosca de 24 mm, altura de 200 mm, aço carbono zincado",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Tipo PNC",
        href: "/downloads/suporte-nivelador-pnc.pdf",
        note: "PDF com códigos, dimensões e materiais.",
      },
    ],
  },

  pnu: {
    intro: [
      "O suporte nivelador PNU permite o nivelamento preciso de qualquer tipo de equipamento. Um sistema especial de fixação entre o parafuso e a base garante ângulo de articulação de até 15°.",
      "É fabricado em aço carbono 1020 zincado (F) ou em aço inox 304 (I), e pode vir com base de borracha opcional.",
    ],
    highlights: [
      { title: "Articulação de até 15°", text: "Compensa pisos irregulares." },
      { title: "Base de borracha opcional", text: "Borracha de 65/70 Shore, resistente a óleo, evita o deslizamento e reduz a vibração." },
      { title: "Aço carbono ou inox", text: "Aço carbono 1020 zincado (F) ou aço inox 304 (I), para a linha inox em alimentos e farmacêutica." },
      { title: "Padronização da planta", text: "Um mesmo modelo atende a vários equipamentos." },
    ],
    keyFacts: [
      { label: "Diâmetro da base", value: "de 40 a 125 mm (conforme o PDF)" },
      { label: "Rosca do parafuso", value: "de M10 a M24" },
      { label: "Altura", value: "de 70 a 150 mm" },
      { label: "Material", value: "aço carbono 1020 zincado (F) ou aço inox 304 (I)" },
    ],
    optionsTitle: "Como selecionar",
    options: [
      "Código: PNU [/A, se tiver base de borracha] [diâmetro da base] [rosca do parafuso] [altura] [material]",
      "Exemplo: PNU 125 24 150 I — base de 125 mm, rosca de 24 mm, altura de 150 mm, aço inox 304",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Tipo PNU",
        href: "/downloads/suporte-nivelador-pnu.pdf",
        note: "PDF com códigos, dimensões e materiais.",
      },
    ],
  },
};
