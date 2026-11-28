import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Controle de velocidade rotativo". */
export const rotarySpeedModelDetails: Record<string, ModelDetails> = {
  vsg: {
    intro: [
      "O controlador VSG tem construção simples, leve e robusta, e entrega desempenho seguro em muitas aplicações industriais. Ele controla a velocidade de movimento de eixos e de cargas articuladas.",
      "A tecnologia patenteada usa o cisalhamento da viscosidade do silicone: um rotor interno gira dentro do fluido, dentro de uma carcaça fixa, e o fluido gera a resistência e o movimento suave. A viscosidade de cada VSG é escolhida depois de analisar variáveis do sistema, como tamanho, peso, fonte de força e tempo de ciclo desejado.",
      "Em portas de enrolar, um único VSG é instalado no eixo com chaveta da porta, seguindo as instruções do fabricante. Diferente de dispositivos de catraca, que fazem barulho, ele não exige ajustes na instalação nem em uso e controla a velocidade de abertura e de fechamento da maioria das portas grandes. Em portas muito grandes, é possível usar mais de um controlador.",
    ],
    highlights: [
      {
        title: "Controle suave e seguro",
        text: "Movimento rotativo controlado de forma silenciosa, sem catraca.",
      },
      {
        title: "360° nos dois sentidos",
        text: "Velocidade consistente em toda a volta, em qualquer direção de giro.",
      },
      {
        title: "Livre de manutenção",
        text: "Não exige ajustes na instalação nem durante o uso.",
      },
      {
        title: "Uso interno ou externo",
        text: "Temperatura de trabalho de -40 °C a +95 °C (-40 °F a +200 °F).",
      },
      {
        title: "Movimento linear",
        text: "Também atende movimento linear com integração simples de cremalheira e pinhão.",
      },
      {
        title: "Fixação padrão",
        text: "Furos de eixo e rasgos de chaveta nas medidas padrão do mercado.",
      },
    ],
    keyFacts: [
      { label: "Material", value: "compósito polimérico de alto desempenho" },
      { label: "Peso", value: "1,0 kg (2,0 lb)" },
      { label: "Fluido de amortecimento", value: "silicone de 1K a 600K cSt (1K, 5K, 10K, 30K, 60K, 100K, 300K e 600K)" },
      { label: "Temperatura de operação", value: "-40 °C a +95 °C" },
      { label: "Torque de partida", value: "4 Nm (fluidos 1K, 5K, 10K); 5,6 Nm (30K e 60K); 8 Nm (100K ou mais)" },
      { label: "Tolerância do torque", value: "±10%" },
      { label: "Aplicação original (OEM)", value: "controle da descida de portas de aço de enrolar" },
    ],
    optionsTitle: "Aplicações comuns",
    options: [
      "Portas de aço de enrolar, portas corta-fogo, grades e venezianas",
      "Transferência: frenagem de roletes livres de transportadores e de rampas",
      "Manipulação de material: integração em içamento e proteção de carga contra queda livre",
      "Direção: a resistência protege contra esterçamento excessivo",
      "Indústria de entretenimento: limitação de balanço e de curso de movimento",
      "Segurança industrial: controle de eixos, cabos ou cargas oscilantes",
      "Aplicações marítimas: construção de alta tecnologia, 100% não metálica",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — VSG (controlador de velocidade viscoso)",
        href: "/downloads/velocidade-rotativa-vsg.pdf",
        note: "PDF em inglês com código de pedido, furos de eixo e chavetas, viscosidades e gráficos de seleção por torque e por peso da porta.",
      },
    ],
    why: {
      title: "Por que escolher o VSG",
      items: [
        "Atende normas do setor e foi aprovado no teste de queima de 3 horas para portas corta-fogo",
        "Usado pela maioria dos grandes fabricantes de portas de enrolar",
        "Desempenho definido para o cliente, em ampla faixa de rotações",
        "Instalação simples em equipamentos novos e em modernizações",
      ],
    },
    cta: {
      title: "Precisa de um VSG para sua aplicação?",
      text: "Informe o peso, a altura da porta ou da carga, o diâmetro do eixo e o tempo de ciclo desejado. A equipe técnica indica a viscosidade ideal.",
    },
  },
};
