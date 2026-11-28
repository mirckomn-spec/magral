import type { ModelDetails } from "./categories";

const catalogPdf = {
  name: "Catálogo — válvulas de controle de fluxo e válvulas piloto pneumáticas (air pilot switch)",
  href: "/downloads/valvulas-alta-pressao-sc-fluxo-piloto.pdf",
  note: "PDF em inglês, com 8 páginas: tabela de códigos antigos e novos e dados das válvulas de controle de fluxo e de piloto pneumático.",
};

/** Conteúdo das páginas de modelo da categoria "Válvulas para alta pressão". */
export const highPressureValveModelDetails: Record<string, ModelDetails> = {
  "piloto-pneumatico": {
    intro: [
      "A válvula direcional com piloto pneumático da SC Hydraulic é formada por um sensor de alta pressão ligado diretamente a uma válvula pneumática de três vias, que pode operar normalmente aberta ou normalmente fechada. A mola do sensor aplica ao mecanismo uma força de contrabalanço, ajustável dentro da faixa da mola.",
      "Todas as válvulas direcionais pneumáticas têm uma condição de \"faixa morta\", que deve ser considerada no uso. Essa faixa é a diferença entre a pressão de ajuste (set point) do sensor de pressão e a pressão em que a válvula de ar volta à posição original. A faixa morta varia conforme a faixa de pressão, em percentual, e diminui nas pressões altas.",
      "A SC ajusta a válvula na pressão especificada.",
    ],
    highlights: [
      { title: "Liga e desliga automático", text: "Comando automático de boosters de gás ou de bombas, usada em conjunto com um piloto remoto do mesmo booster ou da mesma bomba." },
      { title: "Alarmes e sequenciamento", text: "Atua válvulas pneumáticas em sistemas de alarme, ou sequencia a operação de outro sistema depois que uma certa pressão é detectada." },
    ],
    keyFacts: [
      { label: "Válvula pneumática", value: "3 vias, normalmente aberta ou normalmente fechada" },
      { label: "Ajuste", value: "feito pela SC, na pressão especificada" },
    ],
    pdfs: [catalogPdf],
    cta: {
      title: "Precisa de uma válvula direcional com piloto pneumático?",
      text: "Informe a pressão de ajuste, a faixa de pressão e a aplicação. A equipe técnica indica o modelo.",
    },
  },

  direcionais: {
    intro: [
      "As válvulas direcionais da série CV estão disponíveis em quatro tamanhos de conexão, de 1/4\" NPT a 1\" NPT, e podem ser usadas com pressões de até 15.000 psi.",
      "São construídas em aço inoxidável e podem ser usadas com a maioria dos fluidos industriais, inclusive água.",
      "São um componente simples e eficaz, que deixa o fluido fluir em apenas uma direção.",
    ],
    keyFacts: [
      { label: "Série", value: "CV" },
      { label: "Tamanhos de conexão", value: "4 tamanhos, de 1/4\" NPT a 1\" NPT" },
      { label: "Pressão", value: "até 15.000 psi" },
      { label: "Material", value: "aço inoxidável" },
      { label: "Fluidos", value: "a maioria dos fluidos industriais, inclusive água" },
    ],
    pdfs: [catalogPdf],
    cta: {
      title: "Precisa de uma válvula direcional série CV?",
      text: "Informe o tamanho da conexão, a pressão e o fluido. A equipe técnica indica o modelo.",
    },
  },

  alivio: {
    intro: [
      "As válvulas de alívio reguláveis da série 20-500 estão disponíveis em cinco classes de pressão, entre 100 psi e 60.000 psi.",
      "São construídas em aço inoxidável e podem ser usadas com a maioria dos fluidos industriais, inclusive água.",
      "Depois de ajustada, a válvula não deixa a pressão do sistema passar dos limites do projeto.",
    ],
    keyFacts: [
      { label: "Série", value: "20-500, reguláveis" },
      { label: "Classes de pressão", value: "5, entre 100 psi e 60.000 psi" },
      { label: "Material", value: "aço inoxidável" },
      { label: "Fluidos", value: "a maioria dos fluidos industriais, inclusive água" },
    ],
    pdfs: [catalogPdf],
    cta: {
      title: "Precisa de uma válvula de alívio?",
      text: "Informe a pressão de ajuste, a vazão e o fluido. A equipe técnica indica a classe de pressão.",
    },
  },

  descarga: {
    intro: [
      "A válvula de descarga da série 20-400 está disponível em quatro pressões de operação, de 6.000 psi até 30.000 psi.",
      "É usada para liberar automaticamente a pressão hidráulica e substitui as válvulas manuais que existem na maioria dos sistemas de alta pressão.",
      "Um piloto controla a válvula e precisa de 35 a 50 psi para abri-la totalmente.",
    ],
    keyFacts: [
      { label: "Série", value: "20-400" },
      { label: "Pressões de operação", value: "4, de 6.000 psi até 30.000 psi" },
      { label: "Pressão do piloto", value: "35 a 50 psi para abertura total" },
    ],
    pdfs: [catalogPdf],
    cta: {
      title: "Precisa de uma válvula de descarga?",
      text: "Informe a pressão de operação e o ar de comando disponível. A equipe técnica indica o modelo.",
    },
  },

  sequencial: {
    intro: [
      "A válvula 70-1008A000 foi projetada para ser instalada entre o ar de suprimento da montagem filtro-regulador e o ar de acionamento na entrada das bombas SC das séries 10-4, 10-5 e 10-6. A válvula é normalmente fechada.",
      "Com ela, a bomba cicla somente quando é preciso conservar energia, o que aumenta a vida útil da bomba.",
    ],
    keyFacts: [
      { label: "Modelo", value: "70-1008A000" },
      { label: "Bombas compatíveis", value: "SC séries 10-4, 10-5 e 10-6" },
      { label: "Estado normal", value: "normalmente fechada" },
    ],
    pdfs: [catalogPdf],
    cta: {
      title: "Precisa de uma válvula sequencial?",
      text: "Informe o modelo da bomba SC e a pressão do ar de acionamento. A equipe técnica confirma a aplicação.",
    },
  },
};
