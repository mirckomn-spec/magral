import type { ModelDetails } from "./categories";

const catalogPdf = {
  name: "Catálogo — reforçadores de pressão de ar séries AB e ABD",
  href: "/downloads/amplificadores-ar-ab-abd.pdf",
  note: "PDF em espanhol, com 16 páginas: princípio de funcionamento, tabelas de seleção, curvas de vazão, dimensões e sistemas.",
};

/** Conteúdo das páginas de modelo da categoria "Amplificadores de pressão / ar comprimido". */
export const airAmplifierModelDetails: Record<string, ModelDetails> = {
  "abd-5": {
    intro: [
      "O amplificador ABD-5 é de dupla ação e está disponível na relação 5:1.",
      "Ele opera como o amplificador ABL, mas com mais vazão. A série ABD-5 pode amplificar pressões de até 1.250 psi e se adapta com facilidade ao uso com gases industriais.",
    ],
    keyFacts: [
      { label: "Ação", value: "dupla" },
      { label: "Relação", value: "5:1" },
      { label: "Pressão amplificada", value: "até 1.250 psi" },
      { label: "Gases industriais", value: "fácil adaptação" },
    ],
    highlights: [
      { title: "Mais vazão que o ABL", text: "Funciona como o ABL, com vazão maior." },
      { title: "Acionado pelo ar da rede", text: "Sem conexão elétrica e com seção de ar pré-lubrificada." },
    ],
    pdfs: [catalogPdf],
    cta: {
      title: "Precisa de um amplificador ABD-5?",
      text: "Informe a pressão de entrada, a pressão de saída desejada, a vazão e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "abd-2": {
    intro: [
      "O amplificador ABD-2 é de dupla ação e está disponível na relação 2:1.",
      "Ele opera como o amplificador ABL, mas com mais vazão, e se adapta com facilidade ao uso com gases industriais.",
    ],
    keyFacts: [
      { label: "Ação", value: "dupla" },
      { label: "Relação", value: "2:1" },
      { label: "Gases industriais", value: "fácil adaptação" },
    ],
    highlights: [
      { title: "Mais vazão que o ABL", text: "Funciona como o ABL, com vazão maior." },
      { title: "Acionado pelo ar da rede", text: "Sem conexão elétrica e com seção de ar pré-lubrificada." },
    ],
    pdfs: [catalogPdf],
    cta: {
      title: "Precisa de um amplificador ABD-2?",
      text: "Informe a pressão de entrada, a pressão de saída desejada, a vazão e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "abl-4": {
    intro: [
      "O amplificador de ar comprimido da série AB é uma unidade compacta, de ação simples, disponível nas relações 1,7:1, 3,7:1 ou 7:1.",
      "É uma alternativa econômica para aplicações que pedem pressões de retenção estáticas de 100 a 680 psi, quando uma vazão baixa é aceitável. A unidade de ar e o fornecimento são os mesmos, então não é preciso tubulação extra nem conexões elétricas.",
      "O tamanho compacto, o peso baixo e a capacidade de operar em qualquer posição favorecem máquinas móveis e aplicações OEM. As unidades são pré-lubrificadas e dispensam lubrificação da linha de ar.",
    ],
    keyFacts: [
      { label: "Ação", value: "simples" },
      { label: "Relações", value: "1,7:1, 3,7:1 ou 7:1" },
      { label: "Pressão de retenção estática", value: "100 a 680 psi" },
      { label: "Vazão", value: "baixa" },
      { label: "Posição de montagem", value: "qualquer uma" },
    ],
    optionsTitle: "Aplicações típicas",
    options: [
      "Sistemas de partida de motor a ar",
      "Enchimento de pneus de alta pressão",
      "Liberação de freios acionados por mola",
      "Aumento do torque máximo em pequenas ferramentas pneumáticas",
      "Completar e manter a pressão em amortecedores a ar",
      "Reforço da pressão de ar marginal para atuadores de válvula",
      "Força extra para pequenas pinças pneumáticas, tensionadores de rolos, máquinas de montagem e prensas pneumáticas",
    ],
    pdfs: [catalogPdf],
    cta: {
      title: "Precisa de um amplificador ABL-4?",
      text: "Informe a pressão de entrada, a pressão de retenção desejada e a aplicação. A equipe técnica indica a relação.",
    },
  },
};
