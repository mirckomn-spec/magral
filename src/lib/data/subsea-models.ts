import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Componentes para aplicações sub-sea". */
export const subseaModelDetails: Record<string, ModelDetails> = {
  "atuador-rotativo": {
    intro: [
      "O atuador rotativo para válvulas sub-sea entrega o maior torque de rotação no menor pacote disponível. É usado para operar válvulas de esfera, válvulas paddle e válvulas shear seal em sistemas submarinos, com pressões de serviço hidráulico de até 5.000 psi.",
      "Na versão de palheta dupla, o torque chega a 3.500 lb-pol no tamanho 3, com apenas 500 psi de pressão hidráulica na entrada. Os tamanhos 2 e 1 entregam 1.750 lb-pol e 875 lb-pol, respectivamente. Há curso de rotação de 45°, 90°, 180° e 270°, e o projeto trabalha com folga zero (sem backlash).",
      "O corpo pode ser fabricado em alumínio anodizado com revestimento duro ou em aço inoxidável 316, e há materiais especiais sob consulta.",
    ],
    highlights: [
      { title: "Alto torque, pacote compacto", text: "O maior torque de rotação no menor volume disponível." },
      { title: "Até 5.000 psi", text: "Preparado para serviço hidráulico de alta pressão." },
      { title: "Folga zero", text: "Sem backlash, com posicionamento preciso da válvula." },
      { title: "Quatro cursos de rotação", text: "45°, 90°, 180° e 270°, conforme a válvula." },
      { title: "Materiais para o mar", text: "Alumínio anodizado com revestimento duro ou aço inox 316." },
      { title: "Sob medida", text: "Materiais especiais e eixos específicos disponíveis sob pedido." },
    ],
    keyFacts: [
      { label: "Pressão de serviço hidráulico", value: "até 5.000 psi (≈ 345 bar)" },
      { label: "Torque — tamanho 1", value: "875 lb-pol (≈ 99 N·m)" },
      { label: "Torque — tamanho 2", value: "1.750 lb-pol (≈ 198 N·m)" },
      { label: "Torque — tamanho 3 (palheta dupla)", value: "3.500 lb-pol (≈ 395 N·m), com 500 psi na entrada" },
      { label: "Rotação", value: "45°, 90°, 180° e 270°" },
      { label: "Folga (backlash)", value: "zero" },
      { label: "Materiais", value: "alumínio anodizado com revestimento duro ou aço inox 316" },
    ],
    optionsTitle: "Aplicações",
    options: [
      "Operação de válvulas de esfera submarinas",
      "Operação de válvulas paddle",
      "Operação de válvulas shear seal",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Atuador rotativo de palheta para válvulas sub-sea",
        href: "/downloads/subsea-atuador-rotativo.pdf",
        note: "PDF com a construção do atuador, materiais e dados de torque (em espanhol).",
      },
    ],
    cta: {
      title: "Precisa de um atuador rotativo sub-sea?",
      text: "Informe o torque, o ângulo de rotação, a pressão e o material desejados. A equipe técnica indica o tamanho e a configuração.",
    },
  },

  "atuadores-e-amortecedores": {
    intro: [
      "O desempenho confiável é essencial na produção de energia e se torna crítico a 10.000 pés de profundidade. Para controle de movimento e absorção de energia em aplicações submarinas, a linha de componentes sub-sea reúne atuadores e amortecedores projetados para esse ambiente.",
      "Os amortecedores sub-sea são fabricados sob encomenda para suavizar o pouso de equipamentos de alto valor no fundo do mar. Eles usam orifícios para água do mar, sem óleo hidráulico, o que os torna seguros para o meio ambiente, e podem ser projetados para uso único ou para múltiplos usos.",
      "Para automação submarina compacta, há atuadores lineares para serviço hidráulico de até 5.000 psi, em aço inox 316 eletropolido ou em materiais opcionais, inclusive com molas internas e opções de personalização praticamente ilimitadas.",
    ],
    highlights: [
      { title: "Amortecedores para o fundo do mar", text: "Suavizam o pouso de equipamentos de alto valor." },
      { title: "Orifícios para água do mar", text: "Sem óleo hidráulico e ambientalmente seguros." },
      { title: "Uso único ou múltiplo", text: "Projeto definido conforme a operação." },
      { title: "Atuadores lineares", text: "Para ferramentas submarinas e válvulas de emergência, até 5.000 psi." },
      { title: "Mola interna opcional", text: "Atuadores disponíveis em pacotes com molas internas." },
      { title: "Personalização", text: "Opções de projeto sob medida praticamente ilimitadas." },
    ],
    keyFacts: [
      { label: "Amortecedor — diâmetro", value: "até 6 pol." },
      { label: "Amortecedor — comprimento de haste", value: "até 60 pol." },
      { label: "Amortecedor — diâmetro da haste", value: "até 3,5 pol." },
      { label: "Amortecedor — capacidade de energia", value: "até 9.000.000 lb-pol (≈ 1.000.000 N·m)" },
      { label: "Atuador linear — pressão hidráulica", value: "até 5.000 psi (≈ 345 bar)" },
      { label: "Atuador linear — diâmetro", value: "2,5 a 24 pol." },
      { label: "Atuador linear — diâmetro da haste", value: "0,62 a 3,5 pol." },
      { label: "Materiais", value: "aço inox 316 eletropolido; opcionais sob consulta" },
    ],
    optionsTitle: "Aplicações críticas",
    options: [
      "Atuadores lineares sub-sea para ferramentas submarinas e atuação de válvulas de emergência",
      "Atuadores rotativos sub-sea para válvulas de esfera, paddle e shear seal",
      "Amortecedores sub-sea para pouso de equipamentos de alto valor no fundo do mar",
      "Servomotores customizados para serviços leves em sistemas de propulsão de ROV / AUV",
      "Pressostatos sub-sea para monitoramento de módulos de sistemas de controle submarinos",
    ],
    pdfs: [
      {
        name: "Catálogo — Componentes sub-sea",
        href: "/downloads/subsea-atuadores-e-amortecedores.pdf",
        note: "PDF com amortecedores e atuadores sub-sea, dimensões, materiais e aplicações.",
      },
    ],
    cta: {
      title: "Precisa de componentes para aplicações sub-sea?",
      text: "Conte a profundidade, a carga e o tipo de operação. A equipe técnica prepara a solução sob medida.",
    },
  },
};
