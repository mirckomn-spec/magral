import { gasModelDetails } from "./gas-models";
import { impactModelDetails } from "./impact-models";
import { linearSpeedModelDetails } from "./linear-speed-models";
import { airSpringModelDetails } from "./air-spring-models";
import { pneumaticModelDetails } from "./pneumatic-models";
import { stabOShockModelDetails } from "./stab-o-shock-models";
import { levelerModelDetails } from "./leveler-models";
import { actuatorModelDetails } from "./actuator-models";
import { militaryModelDetails } from "./military-models";
import { accumulatorModelDetails } from "./accumulator-models";
import { airAmplifierModelDetails } from "./air-amplifier-models";
import { customEquipmentModelDetails } from "./custom-equipment-models";
import { expansionTankModelDetails } from "./expansion-tank-models";
import { gasBoosterModelDetails } from "./gas-booster-models";
import { heatExchangerModelDetails } from "./heat-exchanger-models";
import { highPressureValveModelDetails } from "./high-pressure-valve-models";
import { hpuModelDetails } from "./hpu-models";
import { instrumentationModelDetails } from "./instrumentation-models";
import { pneumaticPowerModelDetails } from "./pneumatic-power-models";
import { hydropneumaticPumpModelDetails } from "./hydropneumatic-pump-models";
import { manualPumpModelDetails } from "./manual-pump-models";
import { highPressureModelDetails } from "./high-pressure-models";
import { rotarySpeedModelDetails } from "./rotary-speed-models";
import { rubberModelDetails } from "./rubber-models";
import { vibrationIsolatorModelDetails } from "./vibration-isolator-models";
import { wireRopeModelDetails } from "./wire-rope-models";
import { subseaModelDetails } from "./subsea-models";

export type ModelPdf = { name: string; href: string; note?: string };

export type ModelDetails = {
  intro: string[];
  highlights?: { title: string; text: string }[];
  keyFacts?: { label: string; value: string }[];
  optionsTitle?: string;
  options?: string[];
  /** Zero, um ou mais PDFs (a primeira entrada é exibida na página). */
  pdfs?: ModelPdf[];
  /** Fichas técnicas em imagem (usadas quando não há PDF). */
  specImages?: { src: string; alt: string; width: number; height: number }[];
  /** Links externos opcionais (ex.: catálogo online do fabricante). */
  links?: { label: string; href: string; note?: string }[];
  /** Vídeo do YouTube opcional da página do modelo. */
  video?: { id: string; title: string; text: string };
  /** Seção opcional "por que usar", em lista de tópicos. */
  why?: { title: string; items: string[] };
  cta?: { title: string; text: string };
};

export type CategoryModel = {
  /** Quando existir `details`, o cartão leva à página própria da série. */
  slug?: string;
  name: string;
  image: string;
  details?: ModelDetails;
  /** Quando definido, o cartão abre este endereço externo em nova aba. */
  externalHref?: string;
};

export type CategoryPage = {
  slug: string;
  /** Deve ser idêntico ao nome da categoria em productDivisions. */
  category: string;
  title: string;
  image: string;
  intro: string[];
  advantagesTitle?: string;
  advantages?: { title: string; text: string }[];
  /** Seções extras em lista (ex.: características técnicas), exibidas após as vantagens. */
  sections?: { title: string; intro?: string; items: string[] }[];
  applications?: string[];
  applicationsTitle?: string;
  applicationsIntro?: string;
  sizing?: {
    intro: string;
    steps: { title: string; text: string }[];
    note?: string;
    links?: { label: string; href: string }[];
  };
  video?: { id: string; title: string; text: string };
  /** PDFs exibidos na própria página da categoria. */
  pdfs?: ModelPdf[];
  modelsTitle: string;
  modelsText?: string;
  models: CategoryModel[];
  cta?: { title: string; text: string };
};

/** Liga uma série ao conteúdo detalhado definido em impact-models.ts. */
function withDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: impactModelDetails[slug] };
}

function withGasDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: gasModelDetails[slug] };
}

function withLinearSpeedDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: linearSpeedModelDetails[slug] };
}

function withRotarySpeedDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: rotarySpeedModelDetails[slug] };
}

function withWireRopeDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: wireRopeModelDetails[slug] };
}

function withVibrationDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: vibrationIsolatorModelDetails[slug] };
}

function withAirSpringDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: airSpringModelDetails[slug] };
}

function withPneumaticDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: pneumaticModelDetails[slug] };
}

function withStabDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: stabOShockModelDetails[slug] };
}

function withLevelerDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: levelerModelDetails[slug] };
}

function withActuatorDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: actuatorModelDetails[slug] };
}

function withMilitaryDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: militaryModelDetails[slug] };
}

function withInstDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: instrumentationModelDetails[slug] };
}

function withHpValveDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: highPressureValveModelDetails[slug] };
}

function withPneumaticPowerDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: pneumaticPowerModelDetails[slug] };
}

function withHpuDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: hpuModelDetails[slug] };
}

function withHeatExchangerDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: heatExchangerModelDetails[slug] };
}

function withExpansionTankDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: expansionTankModelDetails[slug] };
}

function withCustomEquipmentDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: customEquipmentModelDetails[slug] };
}

function withGasBoosterDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: gasBoosterModelDetails[slug] };
}

function withManualPumpDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: manualPumpModelDetails[slug] };
}

function withPumpDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: hydropneumaticPumpModelDetails[slug] };
}

function withAirAmplifierDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: airAmplifierModelDetails[slug] };
}

function withAccumulatorDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: accumulatorModelDetails[slug] };
}

function withHighPressureDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: highPressureModelDetails[slug] };
}

function withRubberDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: rubberModelDetails[slug] };
}

function withSubseaDetails(model: Omit<CategoryModel, "slug" | "details">, slug: string): CategoryModel {
  return { ...model, slug, details: subseaModelDetails[slug] };
}

const base = "/categorias/motion/amortecedor-de-impacto";
const gasBase = "/categorias/motion/amortecedor-a-gas";

export const categoryPages: CategoryPage[] = [
  {
    slug: "amortecedor-de-impacto",
    category: "Amortecedor de impacto",
    title: "Amortecedor de Impacto",
    image: "/categorias/motion/amortecedor-de-impacto.jpg",
    intro: [
      "Os amortecedores de impacto hidráulicos desaceleram cargas em movimento de forma controlada e segura, evitando o choque seco no fim do curso. O objeto é freado de maneira progressiva, sem batida, protegendo a máquina, o produto e quem opera o equipamento.",
      "O princípio é simples: a energia cinética da carga é convertida em calor. Quando a haste é empurrada, o óleo interno é pressurizado e forçado a passar por orifícios calibrados, o que o aquece rapidamente. Esse calor passa para o corpo do amortecedor e é dissipado para o ambiente, sem prejudicar o equipamento.",
    ],
    advantagesTitle: "Por que utilizar amortecedores de impacto",
    advantages: [
      {
        title: "Mais vida útil para o equipamento",
        text: "Choques e vibrações caem de forma significativa. Menos danos estruturais, menos paradas não planejadas e menor custo de manutenção ao longo da vida da máquina.",
      },
      {
        title: "Velocidades de operação maiores",
        text: "Com a desaceleração controlada, a máquina pode trabalhar mais rápido sem comprometer a estrutura, o que permite aumentar a taxa de produção.",
      },
      {
        title: "Melhor qualidade de produção",
        text: "Ruído, vibração e impactos nocivos ao processo são reduzidos ou eliminados, com paradas mais suaves e repetitivas.",
      },
      {
        title: "Mais segurança na operação",
        text: "A desaceleração confiável protege também os operadores e as pessoas que trabalham próximas ao equipamento.",
      },
      {
        title: "Vantagem competitiva",
        text: "Máquinas mais rápidas, silenciosas, duráveis e seguras agregam valor ao seu produto e se destacam no mercado.",
      },
    ],
    applications: [
      "Robôs automotivos e robôs de montagem",
      "Formadoras de vidro",
      "Fundição e linhas de transporte",
      "Carros de trilho e pontes rolantes",
      "Parada de pallets",
      "Cilindros pneumáticos e cilindros de haste",
      "Portas deslizantes",
      "Scanners e impressoras",
      "Bobinadeiras de papel",
      "Linhas de transferência",
      "Máquinas de embalagem",
      "Armazenagem automatizada",
      "Equipamentos de medição",
      "Disjuntores",
      "Máquinas-ferramenta",
    ],
    sizing: {
      intro:
        "A escolha do modelo correto depende da energia que o amortecedor precisa absorver. O dimensionamento segue três passos e nossa equipe técnica pode fazer o cálculo junto com você.",
      steps: [
        {
          title: "1. Levante os dados da aplicação",
          text: "Peso da carga em movimento (kg), velocidade de impacto (m/s), força de propulsão (N), número de ciclos por hora e curso desejado (mm).",
        },
        {
          title: "2. Calcule a energia",
          text: "Determine a energia total por ciclo (Nm/ciclo) e a energia total por hora (Nm/h).",
        },
        {
          title: "3. Compare com as tabelas",
          text: "Confronte a energia por ciclo, a energia por hora e a força de propulsão com os valores das tabelas de seleção e escolha o modelo mais adequado.",
        },
      ],
    },
    video: {
      id: "7UM8QmHdoNw",
      title: "Conheça o equipamento em vídeo",
      text: "Assista ao vídeo e veja como um amortecedor de impacto funciona na prática.",
    },
    modelsTitle: "Séries e modelos",
    models: [
      {
        slug: "linha-pesada-hdn",
        name: "Série Linha Pesada HDN",
        image: `${base}/linha-pesada-hdn.jpg`,
        details: {
          intro: [
            "A linha pesada HD/HDN foi desenvolvida para proteger equipamentos contra impactos de grande energia, em aplicações como sistemas automatizados de armazenagem e recuperação, pontes rolantes e carros de guindaste. Há uma ampla variedade de cursos e características de amortecimento, o que aumenta a vida útil da máquina e atende a requisitos rigorosos de desaceleração.",
            "O projeto compacto freia com suavidade e segurança cargas de altíssima energia, de até 8 milhões de lb-pol por ciclo na linha HD. Em vez das molas mecânicas de retorno, esses modelos usam um acumulador de bexiga interno carregado com ar, o que reduz o comprimento total e o peso do conjunto.",
            "Os componentes externos são zincados para maior proteção contra corrosão. Para ambientes muito agressivos, há pintura epóxi e materiais especiais de haste. Toda a linha é projetada para atender às especificações de segurança OSHA, AISE e CMAA, além de normas como DIN e FEM.",
          ],
          highlights: [
            {
              title: "Acumulador de bexiga interno",
              text: "Substitui as molas de retorno, com menor comprimento e menos peso.",
            },
            {
              title: "Resistência à corrosão",
              text: "Componentes zincados, com pintura epóxi e hastes especiais opcionais.",
            },
            {
              title: "Normas de segurança",
              text: "Projeto conforme OSHA, AISE, CMAA, DIN e FEM.",
            },
            {
              title: "Reparável em campo",
              text: "Todos os tamanhos podem ser reparados no local, o que facilita a manutenção.",
            },
            {
              title: "Orifícios personalizados",
              text: "Modelos HDN com orifícios dimensionados sob medida; versões ajustáveis (HDA) também disponíveis.",
            },
            {
              title: "Sensor de retorno da haste",
              text: "Sistema opcional que confirma o retorno completo da haste, para requisitos de segurança de reutilização.",
            },
          ],
          keyFacts: [
            { label: "Energia máxima por ciclo (linha HD)", value: "até 8.000.000 lb-pol (≈ 900.000 Nm)" },
            { label: "Energia máxima por ciclo (HDN)", value: "até 3.000.000 lb-pol (≈ 330.000 Nm)" },
            { label: "Diâmetros padrão HDN", value: "1,5 / 2,0 / 3,0 / 3,5 / 4,0 pol." },
            { label: "Temperatura de operação padrão", value: "-10 °C a +60 °C" },
            { label: "Temperatura com fluido e vedações opcionais", value: "-35 °C a +100 °C" },
            { label: "Taxa máxima de ciclos", value: "60 ciclos/h (com acumulador BA)" },
          ],
          optionsTitle: "Configurações opcionais",
          options: [
            "Foles de proteção",
            "Suportes de manilha (clevis)",
            "Cabos de segurança para aplicações suspensas",
            "Montagens: flange traseiro, pé frontal, pés frontal e traseiro, flanges frontal e traseiro, flange frontal e clevis",
            "Modelos com orifícios personalizados não ajustáveis ou versões ajustáveis (HDA)",
            "Fluidos e pacotes de vedação especiais para ampliar a faixa de temperatura",
            "Acumulador de bexiga (BA) para taxas de ciclo maiores",
            "Sensor de extensão da haste do pistão",
          ],
          pdfs: [
            {
              name: "Catálogo técnico — Amortecedores de linha pesada HDN / HD / HDA",
              href: "/downloads/amortecedores-linha-pesada-hdn.pdf",
              note: "PDF com tabelas de energia, dimensões, montagens e código de pedido (em inglês).",
            },
          ],
          cta: {
            title: "Precisa dimensionar um amortecedor de linha pesada?",
            text: "Envie peso, velocidade de impacto, ciclos por hora e condições do ambiente. A equipe técnica indica o modelo e as opções adequadas.",
          },
        },
      },
      withDetails({ name: "Série Linha Pesada HI", image: `${base}/linha-pesada-hi.jpg` }, "linha-pesada-hi"),
      withDetails(
        { name: "Série para Fábricas de Vidro Glass-Shock", image: `${base}/glass-shock.jpg` },
        "glass-shock",
      ),
      withDetails({ name: "Série Regulável Pequena em Aço Inox CRS", image: `${base}/crs.jpg` }, "crs"),
      withDetails({ name: "Série Autocompensável Média PMXT", image: `${base}/pmxt.jpg` }, "pmxt"),
      withDetails({ name: "Série Autocompensável Compacta PXR", image: `${base}/pxr.jpg` }, "pxr"),
      withDetails({ name: "Série Autocompensável Pequena ECO", image: `${base}/eco.jpg` }, "eco"),
      withDetails({ name: "Série Miniatura Autocompensável TK/STH", image: `${base}/tk-sth.jpg` }, "tk-sth"),
      withDetails({ name: "Série Regulável HP", image: `${base}/hp.jpg` }, "hp"),
      withDetails({ name: "Série Regulável Grande OEM", image: `${base}/oem.jpg` }, "oem"),
      withDetails({ name: "Série Regulável Média OEMXT", image: `${base}/oemxt.jpg` }, "oemxt"),
      withDetails({ name: "Série Regulável Pequena ECO OEM", image: `${base}/eco-oem.jpg` }, "eco-oem"),
      withDetails(
        { name: "Batentes de Poliuretano", image: `${base}/batentes-de-poliuretano.jpg` },
        "batentes-de-poliuretano",
      ),
      withDetails({ name: "Série para Sopradora de PET", image: `${base}/sopradora-de-pet.jpg` }, "sopradora-de-pet"),
      withDetails({ name: "PRO Long", image: `${base}/pro-long.jpg` }, "pro-long"),
      withDetails({ name: "Manutenção e Reparo", image: `${base}/manutencao-e-reparo.jpg` }, "manutencao-e-reparo"),
      withDetails({ name: "Série Linha Pesada Jarret", image: `${base}/linha-pesada-jarret.jpg` }, "linha-pesada-jarret"),
    ],
  },
];

categoryPages.push({
  slug: "amortecedor-a-gas",
  category: "Amortecedor a gás",
  title: "Amortecedor a Gás",
  image: "/categorias/motion/amortecedor-a-gas.jpg",
  intro: [
    "O amortecedor a gás é um elemento regulador hidropneumático. Ele reúne um tubo de pressão, uma haste com conjunto de êmbolo e os componentes de fixação nas duas pontas. Um sistema especial de guia e vedação isola a câmara interna do ambiente externo.",
    "A câmara é preenchida com nitrogênio comprimido. Essa pressão age sobre a seção transversal da haste e gera uma força de expansão, que pode ser ajustada dentro dos limites físicos do produto. Se a força do amortecedor for maior que a do contrapeso, a haste se estende. Se for menor, ela se comprime.",
    "A velocidade de expansão é definida no conjunto do êmbolo, pela seção de passagem entre ele e o tubo de pressão. Além do nitrogênio, a câmara contém um volume preciso de óleo, que lubrifica o conjunto e faz o amortecimento hidráulico no fim do curso.",
  ],
  sizing: {
    intro:
      "Para dimensionar corretamente um amortecedor a gás do tipo LIFT-O-MAT, precisamos saber se o seu caso é de reposição ou de uma nova aplicação.",
    steps: [
      {
        title: "Situação 1 — Reposição",
        text: "Se você conhece o código do amortecedor original, basta informá-lo. Se conhece apenas as dimensões e não a força, preencha a folha de cálculo indicando o exemplo que mais se parece com a sua aplicação. Se ela não se encaixar em nenhum dos desenhos, siga o procedimento de nova aplicação.",
      },
      {
        title: "Situação 2 — Nova aplicação",
        text: "Envie o desenho dimensional da estrutura por e-mail ou pelo formulário de contato, com o peso da estrutura em movimento, os ângulos de abertura e fechamento e as dimensões da estrutura. Os demais dados são solicitados depois da análise do desenho.",
      },
    ],
    note: "Você também pode localizar desenhos 2D e 3D digitando o código da peça no configurador CAD.",
    links: [{ label: "Configurador CAD (desenhos 2D e 3D)", href: "http://stabilus.cadclick.com/index.asp?la=100" }],
  },
  video: {
    id: "yQs2xhz1Ep8",
    title: "Conheça o amortecedor a gás em vídeo",
    text: "Assista ao vídeo e conheça melhor o funcionamento e as aplicações do amortecedor a gás.",
  },
  modelsTitle: "Linhas e modelos",
  modelsText:
    "Escolha a linha conforme a aplicação: reposição, fixações, travamento, ambientes corrosivos ou painéis solares. Nossa equipe técnica ajuda a definir a força correta.",
  models: [
    {
      slug: "amortecedores-solares",
      name: "Amortecedores Solares",
      image: `${gasBase}/amortecedores-solares.jpg`,
      details: {
        intro: [
          "Os amortecedores solares Wind Tamer foram desenvolvidos para proteger rastreadores solares fotovoltaicos (trackers) contra o desprendimento de vórtices em episódios de vento forte. Com forças resistivas de até 12.000 N e comprimentos de até 44 polegadas, o produto patenteado absorve a energia cinética do vento e acompanha o movimento natural do tracker, normalmente entre 0,8 e 1,2 Hz.",
          "O projeto limita a carga: a força resistiva não continua subindo conforme a velocidade do vento aumenta. Isso evita esforços excessivos na estrutura e no próprio amortecedor, e reduz o risco de danos estruturais.",
          "A construção é robusta para operar em condições severas, como temperaturas extremas, poeira, produtos químicos e corrosão. O amortecedor já vem pronto para instalar, sem configuração nem peças adicionais, e há versões para trackers 2-P com módulos de grande formato (LFM).",
        ],
        highlights: [
          {
            title: "Pronto para montar",
            text: "Não exige configuração nem peças adicionais na instalação.",
          },
          {
            title: "Longa vida útil",
            text: "Tratamento térmico e operação de até 2 milhões de ciclos.",
          },
          {
            title: "Resistente ao clima",
            text: "Revestimento de superfície preparado para intempéries.",
          },
          {
            title: "Resistente à corrosão",
            text: "Até 480 horas de ensaio em névoa salina, conforme a norma ASTM B113.",
          },
          {
            title: "Tampa protetora",
            text: "Evita a contaminação do conjunto por sujeira e água.",
          },
          {
            title: "Opções para trackers 2-P LFM",
            text: "Versões para projetos com módulos de grande formato.",
          },
        ],
        keyFacts: [
          { label: "Força resistiva", value: "até 12.000 N" },
          { label: "Comprimento", value: "até 44 polegadas" },
          { label: "Frequência natural do tracker", value: "tipicamente 0,8 a 1,2 Hz" },
          { label: "Vida operacional", value: "até 2 milhões de ciclos" },
          { label: "Temperatura de operação", value: "-30 °C a +80 °C" },
          { label: "Névoa salina", value: "até 480 horas (ASTM B113)" },
        ],
        optionsTitle: "Como o amortecedor é construído",
        options: [
          "Monotubo, com melhor dissipação de calor",
          "Menor acúmulo de sujeira e água no corpo da peça",
          "Vedação externa na haste, que impede a entrada de sujeira e água",
          "Vedação principal de uretano, para maior durabilidade",
          "Válvula inferior, que mantém o amortecimento constante entre extensão e compressão",
          "Haste nitretada, mais resistente à corrosão que a haste cromada",
          "Várias opções de customização conforme a necessidade do cliente",
        ],
        why: {
          title: "Por que usar amortecedores solares",
          items: [
            "Ventos fortes podem causar avarias e torção nas estruturas com tracker.",
            "Os vórtices gerados pelo vento podem danificar as fileiras de painéis.",
            "Ventos de velocidade média podem levar a estrutura à ressonância.",
            "Com os amortecedores, cada fileira responde de forma independente à energia do vento, o que prolonga a vida útil do sistema.",
          ],
        },
        pdfs: [
          {
            name: "Catálogo — Amortecedores solares Wind Tamer",
            href: "/downloads/amortecedores-solares-wind-tamer.pdf",
            note: "PDF com a apresentação do produto, características construtivas e a curva de força de amortecimento.",
          },
        ],
        cta: {
          title: "Precisa de amortecedores para o seu projeto solar?",
          text: "Informe o tipo de tracker, a faixa de forças e as condições do local. A equipe técnica indica a configuração adequada.",
        },
      },
    },
    withGasDetails({ name: "Fixações", image: `${gasBase}/fixacoes.jpg` }, "fixacoes"),
    withGasDetails({ name: "Bloc-O-Lift", image: `${gasBase}/bloc-o-lift.jpg` }, "bloc-o-lift"),
    withGasDetails({ name: "Lift-O-Mat — Linha Inox", image: `${gasBase}/lift-o-mat-inox.jpg` }, "lift-o-mat-inox"),
    withGasDetails(
      { name: "Lift-O-Mat — Linha Montada", image: `${gasBase}/lift-o-mat-montada.jpg` },
      "lift-o-mat-montada",
    ),
    withGasDetails(
      { name: "Lift-O-Mat — Linha Padrão", image: `${gasBase}/lift-o-mat-padrao.jpg` },
      "lift-o-mat-padrao",
    ),
    withGasDetails(
      { name: "Stab-O-Mat / Estab-O-Bloc", image: `${gasBase}/stab-o-mat-estab-o-bloc.jpg` },
      "stab-o-mat",
    ),
  ],
  cta: {
    title: "Precisa dimensionar seu amortecedor a gás?",
    text: "Envie o código original ou o desenho da aplicação com peso, ângulos e dimensões. A equipe técnica calcula a força correta.",
  },
});

categoryPages.push({
  slug: "componentes-sub-sea",
  category: "Componentes para aplicações sub-sea",
  title: "Componentes para Aplicações Sub-Sea",
  image: "/categorias/motion/componentes-sub-sea.jpg",
  intro: [
    "O desempenho confiável é essencial na produção de energia e se torna crítico a 10.000 pés de profundidade. Para soluções de controle de movimento e de absorção de energia em aplicações submarinas, a linha de componentes sub-sea oferece inovação e confiabilidade.",
    "Os produtos ajudam em aplicações críticas, desde a operação de válvulas até o pouso seguro de equipamentos de alto valor no fundo do mar.",
  ],
  applicationsTitle: "Aplicações críticas",
  applications: [
    "Atuadores lineares sub-sea para ferramentas submarinas e atuação de válvulas de emergência",
    "Atuadores rotativos sub-sea para a operação de válvulas de esfera, paddle e shear seal",
    "Amortecedores sub-sea para pouso de equipamentos de alto valor no fundo do mar",
    "Servomotores customizados para serviços leves em sistemas de propulsão de ROV / AUV (veículos operados remotamente ou autônomos)",
    "Pressostatos sub-sea para monitoramento de módulos de sistemas de controle submarinos",
  ],
  modelsTitle: "Linhas e modelos",
  modelsText:
    "Escolha a linha conforme a aplicação. Nossa equipe técnica ajuda a definir torque, pressão, materiais e configuração.",
  models: [
    withSubseaDetails(
      { name: "Atuador Rotativo para Válvulas Sub-Sea", image: "/categorias/motion/sub-sea/atuador-rotativo.jpg" },
      "atuador-rotativo",
    ),
    withSubseaDetails(
      {
        name: "Atuadores e Amortecedores para Aplicações Sub-Sea",
        image: "/categorias/motion/sub-sea/atuadores-e-amortecedores.jpg",
      },
      "atuadores-e-amortecedores",
    ),
  ],
  cta: {
    title: "Precisa de componentes para aplicações sub-sea?",
    text: "Conte a profundidade, a carga e o tipo de operação. A equipe técnica prepara a solução sob medida.",
  },
});

categoryPages.push({
  slug: "componentes-tecnicos-de-borracha",
  category: "Componentes técnicos de borracha",
  title: "Componentes Técnicos de Borracha",
  image: "/categorias/motion/componentes-tecnicos-de-borracha.jpg",
  intro: [
    "Os componentes técnicos de borracha reúnem peças que absorvem movimento, vibração e ruído em máquinas, tubulações e sistemas industriais. A linha inclui acoplamentos flexíveis, juntas de expansão e molas pneumáticas especiais.",
    "Cada produto resolve um problema diferente: ligar eixos com suavidade, compensar a dilatação de tubulações ou isolar vibração e aplicar força com ar comprimido. Nossa equipe técnica ajuda a escolher o componente certo para a sua aplicação.",
  ],
  advantagesTitle: "Linhas de produtos",
  advantages: [
    {
      title: "Acoplamentos flexíveis",
      text: "Fornecidos somente com o elemento elástico. Garantem movimento suave e eliminam os efeitos do movimento irregular do eixo entre máquina e motor.",
    },
    {
      title: "Juntas de expansão",
      text: "Absorvem movimentos causados por dilatação térmica e pela vibração dos equipamentos. O elemento de borracha (fole) também elimina a eletrólise entre metais similares.",
    },
    {
      title: "Molas pneumáticas especiais",
      text: "Mesmas características funcionais das molas pneumáticas consagradas, com materiais para pressões maiores, temperaturas extremas e tipos de fixação especiais.",
    },
  ],
  sections: [
    {
      title: "Juntas de expansão — características",
      intro:
        "As juntas de expansão compensam movimentos em tubulações e reduzem a transmissão de vibração e ruído estrutural.",
      items: [
        "Compensam movimentos laterais, axiais e angulares em tubulações",
        "Absorvem também a vibração e o ruído estrutural",
        'Diâmetros padrão de 1½" (DN40) até 20" (DN500)',
        "Flanges conforme a norma EN 1092-1:2007, PN16",
        "Elemento de borracha em EPDM (vapor de água até 110 °C), NBR (fluidos à base de óleo) ou CIIR (vapor ou água com subácidos, alimentos e álcool)",
        "Compostos de borracha reforçados, com alta segurança contra o deslizamento para fora das flanges em operação",
        "Temperatura de trabalho de -25 °C a +110 °C",
        "Pressão de trabalho de até 16 bar",
      ],
    },
  ],
  applicationsTitle: "Aplicações",
  applications: [
    "Acoplamentos flexíveis: conexão de eixos entre máquina e motor",
    "Juntas de expansão: bombas, compressores, caldeiras, tubulações de vapor, descarga de gases e outros",
    "Molas pneumáticas especiais: atuação, aplicação de forças e amortecimento de vibração",
  ],
  sizing: {
    intro: "Para dimensionar uma junta de expansão, tenha em mãos os dados abaixo.",
    steps: [
      { title: "Dimensões", text: "Diâmetro e comprimento." },
      { title: "Terminais", text: "Tipo e norma dos terminais." },
      { title: "Pressão", text: "Pressão de trabalho ou de projeto." },
      { title: "Temperatura", text: "Temperatura de trabalho ou de projeto." },
      { title: "Movimentos", text: "Axial, lateral ou angular." },
      { title: "Fluido", text: "Vazão ou velocidade e tipo de fluido." },
      {
        title: "Aplicação",
        text: "Bombas, compressores, caldeiras, tubulações de vapor, descarga de gases etc.",
      },
    ],
  },
  modelsTitle: "Linhas e modelos",
  modelsText: "Escolha a linha conforme a aplicação. Nossa equipe técnica ajuda a definir o componente ideal.",
  models: [
    withRubberDetails(
      {
        name: "Molas Pneumáticas Especiais",
        image: "/categorias/motion/componentes-borracha/molas-pneumaticas-especiais.jpg",
      },
      "molas-pneumaticas-especiais",
    ),
  ],
  cta: {
    title: "Precisa de um componente técnico de borracha?",
    text: "Envie os dados da aplicação: dimensões, pressão, temperatura, fluido e tipo de movimento. A equipe técnica indica a solução.",
  },
});

categoryPages.push({
  slug: "controle-de-velocidade-linear",
  category: "Controle de velocidade linear",
  title: "Controle de Velocidade Linear",
  image: "/categorias/motion/controle-de-velocidade-linear.jpg",
  intro: [
    "Os controladores hidráulicos de velocidade regulam a velocidade, ou o tempo, que um mecanismo leva para ir de uma posição a outra. Com tecnologia patenteada, melhoram o desempenho de aplicações industriais e reduzem de forma significativa o choque e a vibração causados pela operação sem controle.",
    "Podem ser instalados em qualquer posição e não exigem reservatório externo de fluido. São muito usados para controlar cilindros pneumáticos, guias lineares, tampas de compartimentos e outros movimentos.",
  ],
  applicationsTitle: "Aplicações",
  applications: [
    "Manipuladores de material",
    "Processamento de alimentos",
    "Parafusadeiras",
    "Cilindros pneumáticos",
    "Equipamentos de corte",
    "Impressoras",
    "Ferramentas pneumáticas",
    "Transportadores suspensos",
  ],
  sizing: {
    intro: "Calcular um controlador de velocidade é simples. Siga os passos abaixo.",
    steps: [
      {
        title: "1. Levante os dados",
        text: "Direção do amortecimento (tração, compressão ou ambas), curso desejado (mm), força de propulsão (N), velocidade desejada (mm/s) e número de ciclos por hora.",
      },
      {
        title: "2. Calcule a energia",
        text: "Determine a energia total por hora (Nm/h).",
      },
      {
        title: "3. Compare com as tabelas",
        text: "Confronte os valores encontrados com os das tabelas dos controladores.",
      },
      {
        title: "4. Escolha o modelo",
        text: "Selecione o modelo da série desejada.",
      },
    ],
    note: "Atenção: a força de propulsão e a velocidade devem ser medidas no local da instalação.",
  },
  modelsTitle: "Séries e modelos",
  modelsText:
    "Escolha a série conforme o sentido do controle, o curso e a energia da aplicação. Nossa equipe técnica ajuda no dimensionamento.",
  models: [
    withLinearSpeedDetails({ name: "DA", image: "/categorias/motion/controle-linear/da.jpg" }, "da"),
    withLinearSpeedDetails(
      { name: "Série Hydrocheck", image: "/categorias/motion/controle-linear/hydrocheck.jpg" },
      "hydrocheck",
    ),
    withLinearSpeedDetails(
      { name: "Série ADA 700", image: "/categorias/motion/controle-linear/ada-700.jpg" },
      "ada-700",
    ),
    withLinearSpeedDetails(
      { name: "Série ADA 500", image: "/categorias/motion/controle-linear/ada-500.jpg" },
      "ada-500",
    ),
  ],
  cta: {
    title: "Precisa dimensionar um controlador de velocidade?",
    text: "Envie o curso, a força de propulsão, a velocidade e os ciclos por hora. A equipe técnica indica o modelo.",
  },
});

categoryPages.push({
  slug: "controle-de-velocidade-rotativo",
  category: "Controle de velocidade rotativo",
  title: "Controle de Velocidade Rotativo",
  image: "/categorias/motion/controle-de-velocidade-rotativo.jpg",
  intro: [
    "Os controladores hidráulicos e viscosos de velocidade regulam a velocidade, ou o tempo, que um mecanismo leva para se mover de uma posição até outra. Com tecnologia patenteada, melhoram o desempenho de aplicações industriais e reduzem de forma significativa o choque e a vibração causados pela operação sem controle.",
    "Podem ser usados em qualquer posição e não precisam de reservatório externo de fluido. São comuns no controle de cilindros pneumáticos, guias lineares, tampas de compartimentos e movimentos rotativos de eixos e cargas articuladas.",
  ],
  modelsTitle: "Séries e modelos",
  modelsText: "Conheça a série disponível para controle de movimento rotativo.",
  models: [
    withRotarySpeedDetails(
      { name: "Série VSG — Rotativa", image: "/categorias/motion/controle-rotativo/vsg.jpg" },
      "vsg",
    ),
  ],
  cta: {
    title: "Precisa controlar um movimento rotativo?",
    text: "Informe o peso da carga, o diâmetro do eixo e o tempo de ciclo desejado. A equipe técnica indica o modelo e a viscosidade.",
  },
});

categoryPages.push({
  slug: "isoladores-de-vibracao-wire-rope",
  category: "Isoladores de vibração wire rope",
  title: "Isoladores de Vibração Wire Rope",
  image: "/categorias/motion/isoladores-wire-rope.jpg",
  intro: [
    "A ampla linha de isoladores wire rope foi desenvolvida para reduzir os efeitos prejudiciais de choques e vibrações. Cada isolador tem um cabo de aço inox trançado, passado por barras de retenção de liga de alumínio e prensado para isolar de forma eficaz.",
    "Por serem totalmente metálicos e resistentes à corrosão, têm alta performance e estabilidade no ambiente. Temperaturas extremas, produtos químicos, óleos, ozônio e abrasivos não os afetam.",
    "Graças ao sistema de prensagem patenteado, à variedade de tamanhos e às opções versáteis de montagem, esses isoladores helicoidais atendem a indústria em geral e a defesa, nos padrões MIL-STD-810, MIL-STD-167, MIL-S-901, MIL-E-5400, STANAG-042, BV43-44 e DEF-STAN 0755.",
  ],
  sections: [
    {
      title: "Principais características",
      items: [
        "Carga estática suportada de até 2.400 kg",
        "Compressão/rolagem de até 45 graus",
        "Rolagem fixa e cisalhamento fixo",
        "Cabo de aço inox e barras de alumínio compatíveis com a norma RoHS",
      ],
    },
  ],
  applicationsTitle: "Aplicações típicas",
  applications: [
    "Isolamento de bombas, geradores e compressores",
    "Caixas de transporte, patins e contêineres",
    "Equipamentos de processamento químico",
    "Carrinhos, transportadores e macas",
    "Chaminés, lavadores e vasos",
    "Suspensão de tubulação de usinas elétricas",
    "Transporte rodoviário",
    "Equipamentos de navegação",
    "Abrigos transportáveis",
    "Armários eletrônicos",
    "Isolamento sísmico",
  ],
  modelsTitle: "Linhas e modelos",
  modelsText:
    "Escolha a linha conforme a carga, o espaço disponível e o tipo de aplicação. Nossa equipe técnica ajuda no dimensionamento.",
  models: [
    withWireRopeDetails({ name: "HERM", image: "/categorias/motion/isoladores-wire-rope/herm.jpg" }, "herm"),
    withWireRopeDetails({ name: "WEAR™", image: "/categorias/motion/isoladores-wire-rope/wear.jpg" }, "wear"),
    withWireRopeDetails(
      { name: "Compact Wire Rope", image: "/categorias/motion/isoladores-wire-rope/compact-wire-rope.jpg" },
      "compact-wire-rope",
    ),
    withWireRopeDetails(
      { name: "Wire Rope", image: "/categorias/motion/isoladores-wire-rope/wire-rope.jpg" },
      "wire-rope",
    ),
  ],
  cta: {
    title: "Precisa de um isolador de vibração?",
    text: "Informe a carga, o número de apoios, a frequência de excitação e o nível de choque. A equipe técnica indica a linha e o modelo.",
  },
});

const vibDir = "/categorias/motion/isoladores-vibracao";

categoryPages.push({
  slug: "isoladores-de-vibracao",
  category: "Isoladores de vibração",
  title: "Isoladores de Vibração",
  image: "/categorias/motion/isoladores-de-vibracao.jpg",
  intro: [
    "Distribuída e representada com exclusividade no Brasil pela MAGRAL®, a AMC MECANOCAUCHO projeta e fabrica suportes antivibração e compostos de isolamento acústico para os setores industrial e da construção. A empresa está no mercado desde 1969 e desenvolve suportes antivibração há mais de 50 anos.",
    "Suas soluções contra ruído e vibração combinam borracha, metal, molas, Sylomer® e outros materiais. Com uma ampla linha de produtos e o conhecimento técnico acumulado, a AMC atende a uma grande variedade de aplicações.",
    "Pelo próprio projeto, as máquinas industriais têm elementos alternativos e rotativos. O trabalho desses elementos gera vibrações inevitáveis, principalmente quando há desbalanceamento de peças móveis. O resultado é a redução da vida útil da máquina, pelo desgaste acelerado das peças, e a transmissão da vibração para as estruturas ao redor. Os suportes antivibração resolvem os problemas de transmissão de ruído e vibração e protegem as pessoas e o meio ambiente dos efeitos nocivos.",
  ],
  applicationsTitle: "Aplicações",
  applicationsIntro: "Os isoladores de vibração Novibra são usados com frequência em:",
  applications: [
    "Geração de energia elétrica",
    "Compressão de ar",
    "Bombeamento de líquidos",
    "Veículos industriais",
    "Máquinas-ferramenta",
    "Propulsão marítima e equipamentos auxiliares",
    "Máquinas agrícolas e de construção",
    "Isolamento acústico de instalações e locais",
    "Peneiras vibratórias, tremonhas, silos e peneiras alimentadoras",
  ],
  modelsTitle: "Linhas e modelos",
  modelsText:
    "Escolha a linha conforme o equipamento, a carga e a frequência de vibração. Nossa equipe técnica ajuda no dimensionamento.",
  models: [
    withVibrationDetails({ name: "Wire Rope, FZM", image: `${vibDir}/wire-rope-fzm.jpg` }, "wire-rope-fzm"),
    withVibrationDetails({ name: "Suporte Tubulações", image: `${vibDir}/suporte-tubulacoes.jpg` }, "suporte-tubulacoes"),
    withVibrationDetails(
      { name: "SH e Aplicações Carga Pesada", image: `${vibDir}/sh-carga-pesada.jpg` },
      "sh-carga-pesada",
    ),
    withVibrationDetails(
      { name: "NF, Suporte com Nivelador", image: `${vibDir}/nf-suporte-nivelador.jpg` },
      "nf-suporte-nivelador",
    ),
    withVibrationDetails({ name: "Mola Elastomérica", image: `${vibDir}/mola-elastomerica.jpg` }, "mola-elastomerica"),
    withVibrationDetails({ name: "DRD, DSD, ATP", image: `${vibDir}/drd-dsd-atp.jpg` }, "drd-dsd-atp"),
    { name: "Cones, DSM, TF, SC, CB, AT, SPS", image: `${vibDir}/cones.jpg` },
    withVibrationDetails({ name: "Bucha e Acoplamentos", image: `${vibDir}/bucha-acoplamentos.jpg` }, "bucha-acoplamentos"),
    withVibrationDetails(
      { name: "BRB, BSB, MD, Marines", image: `${vibDir}/brb-bsb-md-marines.jpg` },
      "brb-bsb-md-marines",
    ),
    withVibrationDetails({ name: "Bobinas", image: `${vibDir}/bobinas.jpg` }, "bobinas"),
    withVibrationDetails({ name: "Blocos e Mantas", image: `${vibDir}/blocos-mantas.jpg` }, "blocos-mantas"),
    withVibrationDetails(
      { name: "Isolador de Vibração para Tubulações", image: `${vibDir}/isolador-tubulacoes.jpg` },
      "isolador-tubulacoes",
    ),
    withVibrationDetails({ name: "Placas Sylomer", image: `${vibDir}/placas-sylomer.jpg` }, "placas-sylomer"),
    withVibrationDetails(
      { name: "Mola Elastomérica Reforçada", image: `${vibDir}/mola-elastomerica-reforcada.jpg` },
      "mola-elastomerica-reforcada",
    ),
    withVibrationDetails({ name: "Akustic", image: `${vibDir}/akustic.jpg` }, "akustic"),
    withVibrationDetails({ name: "Mola Helicoidal", image: `${vibDir}/mola-helicoidal.jpg` }, "mola-helicoidal"),
  ],
  cta: {
    title: "Precisa isolar a vibração de um equipamento?",
    text: "Informe o equipamento, o peso, a rotação e o ambiente de instalação. A equipe técnica indica a linha e o modelo.",
  },
});

const airDir = "/categorias/motion/molas-pneumaticas";

categoryPages.push({
  slug: "molas-pneumaticas",
  category: "Molas pneumáticas",
  title: "Molas Pneumáticas",
  image: "/categorias/motion/molas-pneumaticas.jpg",
  intro: [
    "As molas pneumáticas são duráveis, precisas e econômicas, e servem a uma grande variedade de aplicações, principalmente como atuadores e como isoladores de vibração.",
    "Suportam cargas de 13 a 15.500 kg e cursos de até 498 mm.",
  ],
  advantagesTitle: "Para que servem",
  advantages: [
    {
      title: "Como atuador",
      text: "Geram movimentos lineares ou angulares. Oferecem curso favorável em relação à altura comprimida, em comparação com cilindros pneumáticos, e aceitam ar, água ou nitrogênio.",
    },
    {
      title: "Como isolador",
      text: "Reduzem os efeitos prejudiciais da vibração. Isolam a vibração e regulam a altura da carga ao mesmo tempo, e mantêm o isolamento mesmo com cargas variáveis.",
    },
    {
      title: "Absorção de choques",
      text: "Também são recomendadas para absorver choques.",
    },
  ],
  sections: [
    {
      title: "Materiais padrão e temperatura",
      items: [
        "Elastômero: borracha natural (NR) ou, sob encomenda, cloropreno (CR) ou epicloridrina (ECO)",
        "Terminações retentoras: aço forjado, liga de zinco fundido, alumínio fundido ou aço inox, sob encomenda",
        "Temperatura de trabalho contínuo (40 horas ou mais por semana): borracha natural de -40 °C a +57 °C; cloropreno de -30 °C a +90 °C; epicloridrina até +110 °C",
      ],
    },
    {
      title: "Elementos flexíveis reforçados",
      items: [
        "Wingprene e borracha natural, reforçados de fábrica",
        "Terminações retentoras: aço forjado, liga de zinco fundido ou alumínio fundido",
        "Temperatura de operação: Wingprene de -40 °C a +100 °C; borracha natural de -55 °C a +70 °C",
      ],
    },
    {
      title: "Aplicações típicas como atuador",
      items: [
        "Injeção ou ejeção de peças na manufatura",
        "Sistemas de transporte ou transferência",
        "Sistemas de tensionamento",
        "Sistemas de desmoldagem de fundição",
        "Paletizadoras e aplicadores de etiquetas em equipamentos de embalagem",
        "Parques de diversão",
        "Sistemas de freio e embreagem",
      ],
    },
    {
      title: "Aplicações típicas como isolador de vibração",
      items: [
        "Sistemas vibratórios",
        "Separadores vibratórios",
        "Separadores centrífugos",
        "Mesas e máquinas de medição",
        "Máquinas de lavar e secadoras industriais",
        "Teares",
        "Ventiladores, motores e exaustores",
        "Peneiras vibratórias",
      ],
    },
  ],
  sizing: {
    intro: "Para dimensionar a mola pneumática, reúna os dados básicos da sua aplicação.",
    steps: [
      {
        title: "Aplicação como atuador",
        text: "Força desejada (N), número de atuadores, curso desejado (mm), pressão disponível (bar) e temperatura de trabalho (°C).",
      },
      {
        title: "Aplicação como isolador",
        text: "Carga total (N), número de isoladores, frequência de excitação (rpm), pressão disponível (bar) e temperatura de trabalho (°C).",
      },
      {
        title: "Batente interno",
        text: "É necessário quando não há paradas externas, quando há impactos intensos na altura comprimida ou quando equipamentos vibratórios operam sobre uma mola desinflada.",
      },
    ],
    note: "Operação e instalação: limite o curso para não exceder a altura máxima permitida; use batentes para a altura mínima (ou molas com batente interno). Deslocamento máximo entre as placas superior e inferior: 10 mm. Pressão máxima: 100 psi (7 bar). Não use em torção. Ângulo máximo de inclinação: 30°.",
  },
  video: {
    id: "HAAZ39dI_oA",
    title: "Molas pneumáticas",
    text: "Assista ao vídeo e conheça mais sobre o equipamento.",
  },
  modelsTitle: "Tipos e modelos",
  modelsText:
    "Escolha o tipo conforme o espaço disponível, o curso e a carga. Nossa equipe técnica ajuda no dimensionamento.",
  models: [
    withAirSpringDetails({ name: "Bolsas para Pantógrafos", image: `${airDir}/bolsas-pantografos.jpg` }, "bolsas-pantografos"),
    withAirSpringDetails({ name: "Tampa em Aço Inox", image: `${airDir}/tampa-aco-inox.jpg` }, "tampa-aco-inox"),
    withAirSpringDetails({ name: "Válvula de Controle", image: `${airDir}/valvula-controle.jpg` }, "valvula-controle"),
    withAirSpringDetails({ name: "Tipo Convolução Tripla", image: `${airDir}/convolucao-tripla.jpg` }, "convolucao-tripla"),
    withAirSpringDetails({ name: "Tipo Convolução Dupla", image: `${airDir}/convolucao-dupla.jpg` }, "convolucao-dupla"),
    withAirSpringDetails({ name: "Tipo Convolução Simples", image: `${airDir}/convolucao-simples.jpg` }, "convolucao-simples"),
    withAirSpringDetails({ name: "Tipo Lóbulo Rodante", image: `${airDir}/lobulo-rodante.jpg` }, "lobulo-rodante"),
    withAirSpringDetails({ name: "Tipo Deslizante", image: `${airDir}/deslizante.jpg` }, "deslizante"),
  ],
  cta: {
    title: "Precisa dimensionar uma mola pneumática?",
    text: "Informe a força ou a carga, o curso, a pressão disponível e a temperatura. A equipe técnica indica o modelo.",
  },
});

const pneuDir = "/categorias/motion/produtos-pneumaticos";

categoryPages.push({
  slug: "produtos-pneumaticos",
  category: "Produtos pneumáticos",
  title: "Produtos Pneumáticos",
  image: "/categorias/motion/produtos-pneumaticos.jpg",
  intro: [
    "A Camozzi Automation oferece uma linha completa de componentes, sistemas e tecnologias pneumáticas, com soluções sob medida para qualquer necessidade de aplicação.",
    "A abordagem multitecnológica combina tecnologia pneumática, proporcional e elétrica com produtos IoT baseados em sistemas ciberfísicos. Isso impulsiona os processos industriais e traz um valor realmente competitivo para os clientes.",
  ],
  applicationsTitle: "Setores de aplicação",
  applications: [
    "Embalagens",
    "Alimentos e bebidas",
    "Plástico e borracha",
    "Automação",
    "Sistemas eletrônicos",
    "Máquinas têxteis",
    "Robótica e montagens",
    "Impressão e papel",
    "Máquinas para processamento de madeira",
  ],
  modelsTitle: "Linhas de produtos",
  modelsText: "Escolha a linha conforme a função na sua máquina. Nossa equipe técnica ajuda na seleção.",
  models: [
    withPneumaticDetails({ name: "Controle", image: `${pneuDir}/controle.jpg` }, "controle"),
    withPneumaticDetails({ name: "Movimento", image: `${pneuDir}/movimento.jpg` }, "movimento"),
    withPneumaticDetails({ name: "Cilindros Pneumáticos", image: `${pneuDir}/cilindros-pneumaticos.jpg` }, "cilindros-pneumaticos"),
    withPneumaticDetails({ name: "Vácuo", image: `${pneuDir}/vacuo.jpg` }, "vacuo"),
    withPneumaticDetails({ name: "Conexões", image: `${pneuDir}/conexoes.jpg` }, "conexoes"),
    withPneumaticDetails({ name: "Preparação de Ar", image: `${pneuDir}/preparacao-de-ar.jpg` }, "preparacao-de-ar"),
  ],
  cta: {
    title: "Precisa de componentes pneumáticos?",
    text: "Informe a aplicação, a pressão de trabalho e o ambiente. A equipe técnica indica os produtos.",
  },
});

categoryPages.push({
  slug: "stab-o-shock",
  category: "Stab-O-Shock",
  title: "Stab-O-Shock",
  image: "/categorias/motion/stab-o-shock.jpg",
  intro: [
    "Desenvolvidos pela Stabilus, os Stab-o-shock são dispositivos hidráulicos, pressurizados ou não, que amortecem os movimentos de forma controlada.",
    "Funcionam como controladores de velocidade (HD 15, GD 15, HD 24 e GD 29) e como amortecedores de vibração (tipos HD 24/29 BV, MB e TA Damper). No papel de amortecedores de vibração, transformam a energia cinética do movimento em energia térmica inofensiva e reduzem paradas bruscas e oscilações de grande amplitude.",
    "Têm design simples e longa vida útil, e vêm em dois tipos básicos: tração ou compressão. Importante: as forças de amortecimento dependem sempre da velocidade da haste.",
  ],
  sections: [
    {
      title: "Controladores de velocidade",
      items: [
        "Stab-o-shoc HD 15: sentido de montagem específico; amortecimento para forças baixas (até 800 N)",
        "Stab-o-shoc GD 15: sentido de montagem específico; forças baixas, com força de extensão adicional (até 800 N)",
        "Stab-o-shoc GD 15 SP: sem sentido de montagem específico; forças baixas, com transmissão positiva de força nos dois sentidos do movimento e força de extensão adicional",
        "Stab-o-shoc HD 24/29: sentido de montagem específico; forças altas (até 9.000 N)",
        "Stab-o-shoc GD 24/29: sentido de montagem específico; forças altas (até 9.000 N), com força de extensão adicional",
        "Stab-o-shoc GD 24/29 SP: sem sentido de montagem específico; pistões separados; forças altas, com transmissão positiva de força nos dois sentidos e força de extensão adicional",
      ],
    },
    {
      title: "Amortecedores de vibração",
      items: [
        "Stab-o-shoc GD 15 SP: pistão separado, para vibrações horizontais e forças leves",
        "Stab-o-shoc HD 24/29 BV: forças altas e montagem vertical",
        "Stab-o-shoc HD 24/29 MB: amortecedor padrão com válvula inferior e diafragma, para forças altas e montagem em qualquer posição",
        "Stab-o-shoc TA 20: amortecedor padrão para espaços compactos e montagem em qualquer posição",
        "Stab-o-shoc TA 30: para espaços compactos e montagem em qualquer posição",
        "Stab-o-shoc TA 40: para espaços compactos e montagem em qualquer posição",
      ],
    },
  ],
  applicationsTitle: "Aplicações industriais típicas",
  applications: [
    "Tambores de lavadoras",
    "Redução da vibração gerada em processos dinâmicos",
    "Amortecimento de portas e tampas de passagem e superiores",
    "Gabinetes verticais",
    "Desacoplamentos",
    "Mecanismos de máquinas agrícolas",
  ],
  modelsTitle: "Modelo",
  modelsText: "Veja os detalhes, as variações e os catálogos em PDF.",
  models: [
    withStabDetails(
      { name: "Stab-o-shock", image: "/categorias/motion/stab-o-shock/stab-o-shock.jpg" },
      "stab-o-shock",
    ),
  ],
  cta: {
    title: "Precisa de um amortecedor hidráulico?",
    text: "Informe a força, a velocidade da haste, o curso e a posição de montagem. A equipe técnica indica o modelo.",
  },
});

categoryPages.push({
  slug: "suporte-nivelador-articulado",
  category: "Suporte nivelador articulado",
  title: "Suporte Nivelador Articulado",
  image: "/categorias/motion/suporte-nivelador-articulado.jpg",
  intro: [
    "Os suportes niveladores articulados MAGRAL permitem o nivelamento preciso de qualquer tipo de equipamento e são ótimos para padronizar a planta.",
    "Um sistema especial de fixação entre o parafuso e a base garante ângulo de articulação de até 15°, o que posiciona o equipamento mesmo em pisos irregulares.",
    "Como opção, vêm com base de borracha de 65/70 Shore, resistente a óleo, que evita o deslizamento do equipamento e reduz a vibração.",
  ],
  applicationsTitle: "Aplicações",
  applications: [
    "Indústrias alimentícias e farmacêuticas (linha inox)",
    "Máquinas têxteis",
    "Metalúrgica",
    "Bancadas e mesas",
    "Geradores",
    "Compressores",
    "Tornos e retificadoras",
    "Guilhotinas",
    "Sistemas estruturais e muitas outras aplicações",
  ],
  sizing: {
    intro: "Para dimensionar, tenha em mãos os seguintes dados.",
    steps: [
      { title: "1. Peso", text: "Peso total do equipamento." },
      { title: "2. Apoios", text: "Número de pontos de apoio." },
      { title: "3. Parafuso", text: "Diâmetro e rosca desejados do parafuso." },
      { title: "4. Altura", text: "Altura desejada para o nivelamento." },
    ],
    note: "Com o catálogo, acreditamos que um dos modelos atenderá a sua necessidade. Se não for o caso, fabricamos um modelo adequado à sua aplicação, mediante análise da quantidade.",
  },
  modelsTitle: "Tipos e modelos",
  modelsText: "Escolha o tipo conforme a necessidade de fixação ao piso ou à estrutura.",
  models: [
    withLevelerDetails({ name: "Tipo PNC", image: "/categorias/motion/suporte-nivelador/pnc.jpg" }, "pnc"),
    withLevelerDetails({ name: "Tipo PNU", image: "/categorias/motion/suporte-nivelador/pnu.jpg" }, "pnu"),
  ],
  cta: {
    title: "Precisa nivelar um equipamento?",
    text: "Informe o peso, o número de apoios, o parafuso e a altura. A equipe técnica indica o modelo ou fabrica sob medida.",
  },
});

categoryPages.push({
  slug: "atuadores-guias-pincas",
  category: "Atuadores - guias - pinças",
  title: "Atuadores, Guias e Pinças",
  image: "/categorias/motion/atuadores-guias-pincas.jpg",
  intro: [
    "Uma linha completa de produtos compactos, poderosos, duráveis e reparáveis para todas as suas necessidades de atuação.",
    "Os produtos Compact Automation, distribuídos com exclusividade no Brasil, têm foco dedicado em soluções técnicas para cada aplicação. Fornecemos as tecnologias mais recentes em cilindros hidráulicos e pneumáticos para movimentos lineares e giratórios, pinças e fixadores, cilindros guiados, sensores e acessórios.",
    "São produtos métricos e em polegadas, nos formatos cilíndrico e quadrado, com materiais especiais, como inox e outros resistentes à corrosão.",
  ],
  applicationsTitle: "Setores atendidos",
  applicationsIntro: "Atendemos todos os tipos de indústrias e instalações de manufatura, como:",
  applications: [
    "Alimentos e embalagens",
    "Automação geral",
    "Eletrônica",
    "Ciências da vida e indústria médica",
    "Energia",
    "Entre outras",
  ],
  modelsTitle: "Modelos",
  modelsText: "Veja os detalhes e os catálogos em PDF.",
  models: [
    withActuatorDetails(
      {
        name: "Cilindro e Válvulas Especiais",
        image: "/categorias/motion/atuadores-guias-pincas/cilindro-valvulas-especiais.jpg",
      },
      "cilindro-valvulas-especiais",
    ),
  ],
  cta: {
    title: "Precisa de atuadores, guias ou pinças?",
    text: "Contate a MAGRAL para mais informações. A equipe técnica indica o modelo para a sua aplicação.",
  },
});

categoryPages.push({
  slug: "aplicacoes-militares",
  category: "Aplicações militares",
  title: "Aplicações Militares",
  image: "/categorias/motion/aplicacoes-militares.jpg",
  intro: [
    "Para aplicações militares, a MAGRAL oferece produtos e soluções de isolamento de choque e de controle de vibração para ambientes exigentes, como o das embarcações militares.",
    "A linha atende a equipamentos eletrônicos, sistemas de armas e estruturas a bordo, com produtos que seguem normas militares de choque, vibração e ensaio ambiental, como MIL-S-901, MIL-STD-167 e MIL-STD-810.",
    "Além dos produtos, a equipe de engenharia faz a análise do problema e apoia o cliente no projeto, em um trabalho de equipe e de parceria.",
  ],
  sections: [
    {
      title: "Produtos e aplicações a bordo",
      items: [
        "Isolamento eletrônico: cabos de aço, elastômeros e amortecedores hidráulicos",
        "Absorção de energia de armamentos: gestão de recuo e absorção de choque",
        "Patins de estabilização",
        "Isoladores mecânicos",
      ],
    },
  ],
  modelsTitle: "Soluções",
  modelsText: "Veja os detalhes dos produtos e o catálogo em PDF.",
  models: [
    withMilitaryDetails(
      {
        name: "Soluções para Aplicações Embarcadas",
        image: "/categorias/motion/aplicacoes-militares/solucoes-embarcadas.jpg",
      },
      "solucoes-embarcadas",
    ),
  ],
  cta: {
    title: "Precisa de isolamento de choque e vibração?",
    text: "Informe o equipamento, o peso, o nível de choque e a norma exigida. A equipe técnica faz a análise e indica a solução.",
  },
});

const hpDir = "/categorias/fluid/acessorios-alta-pressao";

categoryPages.push({
  slug: "acessorios-para-alta-pressao",
  category: "Acessórios para alta pressão",
  title: "Acessórios para Alta Pressão",
  image: "/categorias/fluid/acessorios-alta-pressao.jpg",
  intro: [
    "Válvulas, conexões, tubos e acessórios adequados a diferentes aplicações e pressões de operação, em escala de 1.000 bar (14.500 psi) até 10.500 bar (152.250 psi).",
    "A linha inclui também ferramentas para preparação de tubos, conexões especiais, blocos manifold e outros itens.",
  ],
  modelsTitle: "Linhas e modelos",
  modelsText: "Escolha a linha conforme a pressão de trabalho e o componente. Nossa equipe técnica ajuda na seleção.",
  models: [
    withHighPressureDetails(
      { name: "Componentes de Alta Pressão para Sistemas de Hidrogênio", image: `${hpDir}/componentes-hidrogenio.jpg` },
      "componentes-hidrogenio",
    ),
    withHighPressureDetails({ name: "Manômetros", image: `${hpDir}/manometros.jpg` }, "manometros"),
    withHighPressureDetails({ name: "Conexões e Nipples", image: `${hpDir}/conexoes-nipples.jpg` }, "conexoes-nipples"),
    withHighPressureDetails(
      { name: "Tubos para Altas Pressões", image: `${hpDir}/tubos-alta-pressao.jpg` },
      "tubos-alta-pressao",
    ),
    withHighPressureDetails({ name: "Válvulas Esfera", image: `${hpDir}/valvulas-esfera.jpg` }, "valvulas-esfera"),
  ],
  cta: {
    title: "Precisa de acessórios para alta pressão?",
    text: "Informe a pressão de trabalho, o fluido, o tamanho e a conexão. A equipe técnica indica os componentes.",
  },
});

const accDir = "/categorias/fluid/acumuladores-hidraulicos";

categoryPages.push({
  slug: "acumuladores-hidraulicos",
  category: "Acumuladores hidráulicos",
  title: "Acumuladores Hidráulicos",
  image: "/categorias/fluid/acumuladores-hidraulicos.jpg",
  intro: [
    "Os acumuladores hidropneumáticos, distribuídos pela MAGRAL, são muito usados para armazenar energia hidráulica, compensar a variação do nível do fluido e absorver choques.",
    "Os fluidos hidráulicos são pouco compressíveis. Por isso, o sistema recebe um meio mais compressível, o gás nitrogênio pressurizado, que armazena energia e faz o sistema reagir rápido às variações de nível e aos choques. O gás fica separado do fluido hidráulico pelo balão reservatório (bexiga).",
    "Quando a pressão sobe no fluido do sistema, o nitrogênio é comprimido e a energia fica guardada para uso posterior.",
  ],
  applicationsTitle: "Aplicações",
  applications: [
    "Armazenagem de energia",
    "Amortecedor de choques",
    "Amortecedor de pulsação de bomba",
    "Absorção de choques",
    "Contrabalanço",
    "Transferência por barreira",
    "Compensador térmico de expansão",
  ],
  sizing: {
    intro:
      "Para dimensionar e selecionar novas unidades, entre em contato com a MAGRAL. Tenha em mãos os seguintes dados básicos:",
    steps: [
      { title: "Tipo de fluido", text: "Fluido usado no sistema hidráulico." },
      { title: "Pressão de trabalho", text: "Pressão em que o sistema opera." },
      { title: "Temperatura de trabalho", text: "Faixa de temperatura da aplicação." },
      { title: "Vazão do sistema", text: "Vazão que o acumulador deve atender." },
      { title: "Tipo de aplicação", text: "Armazenagem de energia, amortecimento de choques ou de pulsação, entre outras." },
    ],
  },
  modelsTitle: "Tipos, acessórios e modelos",
  modelsText:
    "Escolha o tipo de acumulador ou o acessório conforme a pressão, o fluido e a aplicação. Nossa equipe técnica ajuda na seleção.",
  models: [
    {
      name: "Bladder Accumulators",
      image: `${accDir}/bladder-accumulators.jpg`,
      externalHref: "https://www.accumulators.com/bladder-accumulators/",
    },
    withAccumulatorDetails({ name: "Acumuladores Alta Pressão", image: `${accDir}/alta-pressao.jpg` }, "acumuladores-alta-pressao"),
    withAccumulatorDetails({ name: "Acumulador Pistão", image: `${accDir}/pistao.jpg` }, "acumulador-pistao"),
    withAccumulatorDetails({ name: "Acumulador Hid. IBV / EBV", image: `${accDir}/ibv-ebv.jpg` }, "acumulador-ibv-ebv"),
    withAccumulatorDetails({ name: "Acumulador em Aço Inox", image: `${accDir}/aco-inox.jpg` }, "acumulador-aco-inox"),
    withAccumulatorDetails({ name: "Amortecedor de Pulsação", image: `${accDir}/amortecedor-pulsacao.jpg` }, "amortecedor-pulsacao"),
    withAccumulatorDetails(
      { name: "Bloco de Segurança para Acumulador", image: `${accDir}/bloco-seguranca.jpg` },
      "bloco-seguranca",
    ),
    withAccumulatorDetails({ name: "Suportes e Abraçadeiras", image: `${accDir}/suportes-abracadeiras.jpg` }, "suportes-abracadeiras"),
    withAccumulatorDetails({ name: "Acessórios Especiais", image: `${accDir}/acessorios-especiais.jpg` }, "acessorios-especiais"),
    withAccumulatorDetails({ name: "Carregador de Nitrogênio", image: `${accDir}/carregador-nitrogenio.jpg` }, "carregador-nitrogenio"),
    withAccumulatorDetails({ name: "Balão Reservatório (Bexiga)", image: `${accDir}/balao-reservatorio.jpg` }, "balao-reservatorio"),
    withAccumulatorDetails({ name: "Tipo Membrana", image: `${accDir}/tipo-membrana.jpg` }, "tipo-membrana"),
  ],
  cta: {
    title: "Precisa dimensionar um acumulador hidráulico?",
    text: "Informe o fluido, a pressão e a temperatura de trabalho, a vazão e o tipo de aplicação. A equipe técnica indica o modelo.",
  },
});

const ampDir = "/categorias/fluid/amplificadores-ar-comprimido";

categoryPages.push({
  slug: "amplificadores-ar-comprimido",
  category: "Amplificadores de pressão / ar comprimido",
  title: "Amplificadores para Ar Comprimido",
  image: "/categorias/fluid/amplificadores-de-pressao.jpg",
  intro: [
    "Os amplificadores de ar SC/MAGRAL aumentam a pressão do ar comprimido disponível na rede.",
    "Dão ótimos resultados onde há grande volume de ar com baixa pressão, no limite da operação, o que prejudica o desempenho dos equipamentos pneumáticos que precisam de pressões mais altas, constantes ou predeterminadas.",
    "Eles são acionados e alimentados pelo próprio ar pressurizado da rede, sem nenhuma conexão elétrica. Podem ser de ação simples ou dupla. A seção de acionamento por ar opera sozinha, por meio de um carretel desbalanceado que é pressurizado e ventilado alternadamente por um sistema de piloto interno. Essa seção vem pré-lubrificada, então a linha de ar não precisa de lubrificador.",
    "São fáceis de instalar e podem ser montados em parede, bancada, carretas e outros pontos, sem ocupar espaço extra no piso e sem conexões elétricas.",
  ],
  sections: [
    {
      title: "Vantagens",
      items: [
        "Portáteis",
        "Econômicos",
        "Leves",
        "Sem componentes elétricos",
        "Autolubrificados",
        "Ação simples e dupla",
        "Ideais para aplicações OEM",
      ],
    },
  ],
  applicationsTitle: "Aplicação",
  applications: [
    "Força extra para pequenas pinças de ar, tensionadores de rolos, máquinas de montagem e prensas de ar",
    "Elevar e manter a pressão em amortecedores de moldes",
    "Liberar freios acionados por molas",
    "Encher pneus de alta pressão",
    "Aumentar a pressão de ar para atuadores de válvula",
    "Aumentar o torque máximo de pequenas furadeiras a ar",
    "Sistemas de partida de motores a ar",
    "Qualquer aplicação que exija pressão de ar mais alta que a do sistema de ar comprimido",
  ],
  modelsTitle: "Séries e modelos",
  modelsText:
    "Escolha a série conforme a relação de pressão e a vazão necessária. Nossa equipe técnica ajuda na seleção.",
  models: [
    withAirAmplifierDetails({ name: "Série ABD-5 Dupla Ação", image: `${ampDir}/abd-5.jpg` }, "abd-5"),
    withAirAmplifierDetails({ name: "Série ABD-2 Dupla Ação", image: `${ampDir}/abd-2.jpg` }, "abd-2"),
    withAirAmplifierDetails({ name: "Série ABL-4", image: `${ampDir}/abl-4.jpg` }, "abl-4"),
  ],
  cta: {
    title: "Precisa de um amplificador para ar comprimido?",
    text: "Informe a pressão disponível na rede, a pressão desejada, a vazão e a aplicação. A equipe técnica indica o modelo.",
  },
});

const pumpDir = "/categorias/fluid/bombas-hidropneumaticas";

categoryPages.push({
  slug: "bombas-hidropneumaticas",
  category: "Bombas hidropneumáticas",
  title: "Bombas Hidropneumáticas",
  image: "/categorias/fluid/bombas-hidropneumaticas.jpg",
  intro: [
    "As bombas hidropneumáticas MAGRAL e SC Hydraulic funcionam pelo princípio das áreas diferenciais: um pistão de ar aciona um êmbolo de diâmetro menor e produz a relação de pressões. É essa relação que define a pressão máxima de saída.",
    "Elas têm ciclo automático. Quando o ar comprimido é aplicado pela primeira vez, a bomba cicla na velocidade máxima e gera fluxo mínimo. Nessa fase ela trabalha como bomba de transferência e enche o receptor de pressão com líquido. Aos poucos, ela passa a operar em velocidades menores, enquanto a pressão no receptor sobe e oferece mais resistência ao pistão diferencial.",
    "A bomba para sozinha quando a força da pressão de saída e a força do acionamento de ar se equilibram, numa condição estática. Nesse ponto ela mantém a pressão sem consumir energia, o que dá ao usuário uma fonte econômica de potência hidráulica.",
    "Se a pressão de saída cai um pouco, ou se a pressão do ar de acionamento aumenta, a bomba volta a ciclar, graças à sua baixa resistência por atrito.",
  ],
  applicationsTitle: "Aplicação",
  applicationsIntro: "As bombas hidropneumáticas MAGRAL e SC Hydraulic são muito usadas em:",
  applications: [
    "Macaco hidráulico",
    "Prensas",
    "Grampos",
    "Braçadeiras",
    "Tensionadores",
    "Puncionadeiras",
    "Torquímetros",
    "Extratores",
    "Acionamento de válvulas e testes hidrostáticos",
    "Teste de prova de ruptura",
    "Fonte de pressão hidráulica",
    "BOP",
  ],
  video: {
    id: "EdcGfKRKFJk",
    title: "Bombas hidropneumáticas",
    text: "Assista ao vídeo e conheça mais sobre o equipamento.",
  },
  modelsTitle: "Séries e modelos",
  modelsText:
    "Escolha a série conforme a pressão de saída, a vazão e o espaço disponível. Nossa equipe técnica ajuda na seleção.",
  models: [
    withPumpDetails({ name: "Amplificador Série 80-6", image: `${pumpDir}/serie-80-6.jpg` }, "serie-80-6"),
    withPumpDetails({ name: "Amplificador Série 80-5", image: `${pumpDir}/serie-80-5.jpg` }, "serie-80-5"),
    withPumpDetails({ name: "Série L-7 – Bomba Alto Fluxo", image: `${pumpDir}/serie-l7.jpg` }, "serie-l7"),
    withPumpDetails({ name: "Série L-6 – Bomba Alto Volume", image: `${pumpDir}/serie-l6.jpg` }, "serie-l6"),
    withPumpDetails({ name: "Série L-10 – Bomba Dupla Ação", image: `${pumpDir}/serie-l10.jpg` }, "serie-l10"),
    withPumpDetails({ name: "Série 10-6", image: `${pumpDir}/serie-10-6.jpg` }, "serie-10-6"),
    withPumpDetails({ name: "Série 10-5", image: `${pumpDir}/serie-10-5.jpg` }, "serie-10-5"),
    withPumpDetails({ name: "Série 10-4", image: `${pumpDir}/serie-10-4.jpg` }, "serie-10-4"),
    withPumpDetails({ name: "Série L3 e L3C", image: `${pumpDir}/serie-l3.jpg` }, "serie-l3"),
  ],
  cta: {
    title: "Precisa de uma bomba hidropneumática?",
    text: "Informe a pressão de saída, a vazão, a pressão de ar disponível e o fluido. A equipe técnica indica a série.",
  },
});

const manualPumpDir = "/categorias/fluid/bombas-manuais-eletricas";

categoryPages.push({
  slug: "bombas-manuais-eletricas",
  category: "Bombas manuais e elétricas",
  title: "Bombas Manuais e Elétricas",
  image: "/categorias/fluid/bombas-manuais-e-eletricas.jpg",
  intro: [
    "Bombas manuais: totalmente portáteis, com acionamento por alavanca. São fabricadas em aço carbono ou aço inox e ideais para operações em locais sem energia elétrica nem ar comprimido.",
    "Bombas elétricas: acionadas por motor.",
  ],
  applicationsTitle: "Aplicação",
  applications: [
    "Macaco hidráulico",
    "Prensas",
    "Grampos",
    "Braçadeiras",
    "Tensionadores",
    "Puncionadeiras",
    "Torquímetros",
    "Extratores",
    "Acionamento de válvulas e testes hidrostáticos",
    "Teste de prova de ruptura",
    "Fonte de pressão hidráulica",
  ],
  modelsTitle: "Modelos",
  modelsText:
    "Escolha o modelo conforme a pressão de teste e a mobilidade necessária. Nossa equipe técnica ajuda na seleção.",
  models: [
    withManualPumpDetails({ name: "860 N com Carrinho – Manual", image: `${manualPumpDir}/860n-carrinho.jpg` }, "860n-carrinho"),
    withManualPumpDetails({ name: "850 N com Carrinho – Manual", image: `${manualPumpDir}/850n-carrinho.jpg` }, "850n-carrinho"),
    withManualPumpDetails({ name: "870 N – Manual", image: `${manualPumpDir}/870n.jpg` }, "870n"),
    withManualPumpDetails({ name: "860 N – Manual", image: `${manualPumpDir}/860n.jpg` }, "860n"),
    withManualPumpDetails({ name: "860 – Manual", image: `${manualPumpDir}/860.jpg` }, "860"),
    withManualPumpDetails({ name: "850 N – Manual", image: `${manualPumpDir}/850n.jpg` }, "850n"),
    withManualPumpDetails({ name: "850 – Manual", image: `${manualPumpDir}/850.jpg` }, "850"),
  ],
  cta: {
    title: "Precisa de uma bomba manual ou elétrica?",
    text: "Informe a pressão de trabalho, o volume e o fluido. A equipe técnica indica o modelo.",
  },
});

const boosterDir = "/categorias/fluid/booster-para-gas";

categoryPages.push({
  slug: "booster-para-gas",
  category: "Booster para gás",
  title: "Booster para Gás",
  image: "/categorias/fluid/booster-para-gas.jpg",
  intro: [
    "Os boosters para gás da SC Hydraulic, acionados a ar comprimido, são unidades independentes. Um carretel de ciclagem e uma válvula piloto dão a ação alternada automática quando ar ou gás chega à entrada do acionamento pneumático.",
    "O acionamento tem um pistão grande e um conjunto de válvula ligados diretamente a um pistão de bombeamento livre de hidrocarbonetos, com vedações autolubrificantes, que corre numa camisa de aço inoxidável com válvula de retenção integrada.",
    "A área de trabalho do pistão de acionamento é maior que a do pistão da bomba, e isso gera o aumento (boost) de pressão. Basta usar ar ou gás de pressão relativamente baixa na entrada da unidade. A seção de acionamento pneumático é pré-lubrificada, o que dispensa lubrificador na linha de ar, é fácil de instalar e pode ser montada em qualquer posição, sem ocupar espaço extra. Não há conexões elétricas.",
    "Os boosters SC costumam ser usados para elevar gás ou ar de baixa pressão até a pressão mais alta exigida na estação de processo ou de teste. A maioria dos gases industriais (nitrogênio, hélio, hidrogênio, argônio e outros) é entregue sob pressão em cilindros de aço. Se o gás vai ser usado em baixa pressão, como na soldagem, o fornecimento é facilmente canalizado e controlado até o ponto de uso com válvulas simples.",
    "Se o uso final exige gás sob pressão, porém, a pressão do cilindro não pode ser aproveitada depois que cai ao nível exigido. O gás que sobra seria desperdiçado, a menos que seja reforçado. Se a aplicação pede pressão maior que a do cilindro de alimentação comum, é preciso usar um booster de gás. Conforme a unidade escolhida, a pressão do gás pode subir de 25 psi até 25.000 psi.",
    "Além da linha completa de boosters, a MAGRAL projeta e fabrica sistemas de amplificação de gás sob medida. Essas unidades seguem as especificações do cliente e podem incluir filtros, medidores, válvulas piloto, controles de painel, estruturas tubulares e outros itens. Fale com nosso departamento de vendas para saber mais.",
  ],
  sections: [
    {
      title: "Instruções importantes de operação",
      items: [
        "Conexão de alta pressão cônica e rosqueada, para tubo com diâmetro externo de 1/4\".",
        "Consulte a curva de desempenho do booster correspondente para saber as pressões de operação (páginas 9 a 20 do catálogo).",
        "As pressões máximas nominais de saída do material podem ser atingidas em condições especiais de operação. Não use pressões de acionamento pneumático ou de fornecimento de gás que resultem em pressão de saída maior que a \"pressão máxima nominal de saída do material\" da tabela. Consulte a fórmula da pressão estática de bloqueio de saída da tabela (por exemplo, no GBD-30: pressão estática de bloqueio de saída = 30 × Pa + Ps).",
        "Pressão máxima recomendada de operação do acionamento pneumático: 100 psi.",
        "Pressão nominal máxima do acionamento pneumático: 150 psi (somente para a pressão estática de bloqueio de saída).",
        "Pressão máxima de trabalho permitida para boosters de serviço de oxigênio: 5.000 psi.",
        "Pressão máxima de trabalho permitida para boosters de serviço de hidrogênio: 6.000 psi.",
        "Boosters de serviço de oxigênio e de hidrogênio não estão disponíveis em todos os modelos. Consulte a fábrica.",
      ],
    },
    {
      title: "Outras aplicações",
      items: [
        "Enchimento de garrafas a partir de geradores de nitrogênio e de Dewars",
        "Sistemas de suspensão hidrogás",
        "Sistemas automotivos de armazenamento de gás",
        "Armazenamento de gás para rampas deslizantes de aeronaves",
        "Transferência de hexafluoreto de enxofre (SF6) para supressão de arco e isolamento de disjuntores, comum no setor de serviços públicos",
        "Moldagem por injeção de gás",
      ],
    },
  ],
  applicationsTitle: "Aplicação",
  applicationsIntro:
    "Os amplificadores para gás SC são usados em aplicações como:",
  applications: [
    "Corte a laser",
    "Equipamentos de suporte em solo para aeronaves",
    "Máquinas injetoras",
    "Enchimento de cilindros de mergulho (SCUBA)",
  ],
  sizing: {
    intro:
      "Para ajudar a escolher o melhor booster de gás para a sua aplicação, a MAGRAL oferece serviço gratuito de dimensionamento de unidades.",
    steps: [
      { title: "Preencha a planilha de dados", text: "A planilha fica na página 7 do catálogo. Preencha o formulário por completo, porque todas as informações são importantes." },
      { title: "Envie as informações", text: "Por e-mail, para vendas3@magral.com.br, ou por fax, para 714-257-4810." },
    ],
    links: [{ label: "Abrir o catálogo de boosters (planilha na página 7)", href: "/downloads/booster-gas-gbt.pdf" }],
  },
  modelsTitle: "Séries e modelos",
  modelsText:
    "Escolha a série conforme a pressão de suprimento, a pressão desejada e a vazão. Nossa equipe técnica ajuda na seleção.",
  models: [
    withGasBoosterDetails({ name: "Série GBT", image: `${boosterDir}/gbt.jpg` }, "gbt"),
    withGasBoosterDetails({ name: "Série GBD", image: `${boosterDir}/gbd.jpg` }, "gbd"),
    withGasBoosterDetails({ name: "Série GB", image: `${boosterDir}/gb.jpg` }, "gb"),
  ],
  cta: {
    title: "Precisa de um booster para gás?",
    text: "Informe o gás, a pressão de suprimento, a pressão desejada e a vazão. A equipe técnica indica a série.",
  },
});

const customDir = "/categorias/fluid/equipamentos-customizados";

categoryPages.push({
  slug: "equipamentos-customizados",
  category: "Equipamentos customizados e peças especiais",
  title: "Equipamentos Customizados e Peças Especiais",
  image: "/categorias/fluid/equipamentos-customizados.jpg",
  intro: [
    "A MAGRAL Hidráulica e Pneumática, com sua divisão Fluid Control®, projeta e fabrica equipamentos de teste e sistemas sob medida, conforme a demanda e as especificações de cada cliente e as normas técnicas vigentes.",
    "Entre as soluções estão sistemas para testes de risers, bancadas de teste de válvulas, unidades de teste hidrostático, bancadas de calibração de medidores de vazão, unidades de ensaio de solo e rocha e unidades de teste para módulos de controle submarino.",
  ],
  modelsTitle: "Equipamentos e sistemas",
  modelsText:
    "Escolha o equipamento ou descreva a sua necessidade. Nossa equipe técnica desenvolve a solução.",
  models: [
    withCustomEquipmentDetails({ name: "Sistemas para Testes de Risers", image: `${customDir}/testes-risers.jpg` }, "testes-risers"),
    withCustomEquipmentDetails({ name: "Bancada Teste Válvula MGL-109", image: `${customDir}/bancada-mgl109.jpg` }, "bancada-mgl109"),
    withCustomEquipmentDetails({ name: "Easy Pressure", image: `${customDir}/easy-pressure.jpg` }, "easy-pressure"),
    withCustomEquipmentDetails({ name: "Teste de Vazão", image: `${customDir}/teste-vazao.jpg` }, "teste-vazao"),
    withCustomEquipmentDetails(
      { name: "Unidade de Teste de Solo e Rocha", image: `${customDir}/teste-solo-rocha.jpg` },
      "teste-solo-rocha",
    ),
    withCustomEquipmentDetails({ name: "Test Stand", image: `${customDir}/test-stand.jpg` }, "test-stand"),
    withCustomEquipmentDetails(
      { name: "Bancada para Testes de Válvulas", image: `${customDir}/bancada-testes-valvulas.jpg` },
      "bancada-testes-valvulas",
    ),
  ],
  cta: {
    title: "Precisa de um equipamento customizado?",
    text: "Conte a sua necessidade: pressões, fluidos, normas e prazos. A equipe técnica desenvolve a solução.",
  },
});

const expDir = "/categorias/fluid/separador-ar-tanque-expansao";

categoryPages.push({
  slug: "separador-ar-tanque-expansao",
  category: "Separador de ar e tanque de expansão térmica",
  title: "Separador de Ar e Tanque de Expansão Térmica",
  image: "/categorias/fluid/separador-de-ar-e-tanque-de-expansao.jpg",
  intro: [
    "Tanques de expansão térmica com membrana intercambiável em EPDM, em linha de aço carbono ou aço inox.",
    "Separadores de ar, sem filtro ou com filtro em aço inox.",
    "Todos os equipamentos são testados conforme a ASME VIII, Div. I (U Stamped) e a marcação CE.",
  ],
  applicationsTitle: "Aplicação",
  applications: [
    "Proteção de sistemas contra golpes de aríete",
    "Reservatórios compensadores de expansão térmica",
  ],
  modelsTitle: "Modelos",
  modelsText:
    "Escolha o equipamento conforme a função no sistema. Nossa equipe técnica ajuda na seleção.",
  models: [
    withExpansionTankDetails(
      { name: "Tanque de Expansão Térmica – ASME VIII", image: `${expDir}/tanque-expansao-termica.jpg` },
      "tanque-expansao-termica",
    ),
    withExpansionTankDetails(
      { name: "Separadores de Ar – ASME VIII", image: `${expDir}/separadores-de-ar.jpg` },
      "separadores-de-ar",
    ),
  ],
  cta: {
    title: "Precisa de um separador de ar ou tanque de expansão?",
    text: "Informe o volume do sistema, a pressão e a temperatura de trabalho. A equipe técnica indica o equipamento.",
  },
});

const heatDir = "/categorias/fluid/trocadores-de-calor";

categoryPages.push({
  slug: "trocadores-de-calor",
  category: "Trocadores de calor",
  title: "Trocadores de Calor",
  image: "/categorias/fluid/trocadores-de-calor.jpg",
  intro: [
    "O trocador de calor, ou permutador de calor, é um dispositivo que transfere calor de forma eficiente de um meio para outro. Ele passa o calor de um fluido para outro, quando os dois estão em temperaturas diferentes.",
    "Os meios podem ficar separados por uma parede sólida, de modo que nunca se misturem, ou em contato direto. O trocador costuma ser inserido num processo para resfriar ou aquecer um determinado fluido.",
  ],
  applicationsTitle: "Aplicação",
  applicationsIntro: "Os trocadores de calor são muito usados em:",
  applications: [
    "Aquecedores",
    "Refrigeração",
    "Condicionamento de ar",
    "Usinas de geração de energia",
    "Plantas químicas",
    "Plantas petroquímicas",
    "Refinarias de petróleo",
    "Processamento de gás natural",
    "Tratamento de águas residuais",
  ],
  modelsTitle: "Modelos",
  modelsText:
    "Escolha o modelo conforme o fluido, o ambiente e a potência a dissipar. Nossa equipe técnica ajuda no dimensionamento.",
  models: [
    withHeatExchangerDetails({ name: "Ar/Óleo LAC", image: `${heatDir}/lac.jpg` }, "lac"),
    withHeatExchangerDetails({ name: "LAC-M", image: `${heatDir}/lac-m.jpg` }, "lac-m"),
    withHeatExchangerDetails({ name: "PWO", image: `${heatDir}/pwo.jpg` }, "pwo"),
  ],
  cta: {
    title: "Precisa dimensionar um trocador de calor?",
    text: "Informe a potência a dissipar, os fluidos e as temperaturas. A equipe técnica indica o modelo.",
  },
});

const hpuDir = "/categorias/fluid/unidade-potencia-hidraulica";

categoryPages.push({
  slug: "unidade-de-potencia-hidraulica",
  category: "Unidade de potência hidráulica",
  title: "Unidade de Potência Hidráulica",
  image: "/categorias/fluid/unidade-de-potencia-hidraulica.jpg",
  intro: [
    "As unidades de potência hidráulica (HPU) projetadas e fabricadas pela MAGRAL são equipamentos de alta performance para a indústria e, principalmente, para aplicações offshore. Elas acionam com níveis elevados de pressão e velocidade os mecanismos de atuação.",
    "As unidades de potência hidráulica MAGRAL para óleo, água ou meios agressivos são unidades hidráulicas completas, prontas para conexão, que geram pressões de operação de até 7.000 bar. Os sistemas servem a todos os tipos de testes, ao tensionamento e fixação de parafusos e a outras funções que exijam uma determinada pressão.",
    "A pressão é gerada por uma bomba SC Hydraulic operada pneumaticamente, ligada à rede industrial de ar comprimido existente. Não é preciso nenhuma ligação elétrica para gerar a pressão.",
    "Para um comissionamento simples e uma aplicação sem problemas, as unidades vêm com todos os componentes necessários: unidade de controle de ar com filtro combinado e separador de água, válvula reguladora de pressão, manômetro de controle de pressão e válvula de corte manual para interromper a pressão do ar de acionamento. As estruturas são compactas e economizam espaço. Sob pedido, os tanques podem ter alças de transporte ou rodas.",
    "No lado de alta pressão, a unidade tem uma válvula limitadora de pressão (válvula de expansão) e um bloco manifold com uma ou mais saídas de pressão para ligar os corpos de prova, que podem ser desligados separadamente ou ficar todos ligados. Para indicar e monitorar a pressão de operação, há manômetros com glicerina em vários tamanhos, para pressões de até 7.000 bar.",
    "Para operar a unidade, basta ligar a tubulação de ar de acionamento e encher o tanque com o líquido de operação fornecido.",
    "A MAGRAL oferece muitos acessórios para todos os casos de aplicação, como pressostatos, válvulas flutuantes e válvulas direcionais pneumáticas ou elétricas para acionar cilindros. Também estão disponíveis adaptadores de conexão, engates rápidos, filtros de pressão, mangueiras de alta pressão e válvulas de corte e de controle.",
    "A MAGRAL projeta e fabrica as HPUs conforme a sua necessidade. Nossa equipe técnica e comercial recomenda a unidade adequada para o seu caso de aplicação.",
  ],
  advantagesTitle: "Projetadas para superar desafios",
  advantages: [
    {
      title: "Desempenho confiável",
      text: "Construídas com os mais altos padrões de qualidade, as unidades garantem operação suave e consistente mesmo nas condições mais exigentes.",
    },
    {
      title: "Tecnologia avançada",
      text: "Incorporam inovações tecnológicas recentes para otimizar o desempenho e reduzir custos operacionais.",
    },
    {
      title: "Flexibilidade e personalização",
      text: "As soluções se adaptam às necessidades da sua operação, com unidades personalizadas que se encaixam no seu processo produtivo.",
    },
    {
      title: "Suporte técnico especializado",
      text: "A equipe de especialistas dá suporte técnico completo, da instalação à manutenção contínua.",
    },
    {
      title: "Sustentabilidade",
      text: "As soluções hidráulicas são projetadas para reduzir o impacto ambiental, com operações mais limpas e eficientes.",
    },
  ],
  modelsTitle: "Modelos",
  modelsText:
    "Escolha o modelo conforme o tipo de teste e a mobilidade necessária. Nossa equipe técnica ajuda na seleção.",
  models: [
    withHpuDetails({ name: "Painéis de Teste", image: `${hpuDir}/paineis-de-teste.jpg` }, "paineis-de-teste"),
    withHpuDetails({ name: "Unidades Móveis de Potência", image: `${hpuDir}/unidades-moveis.jpg` }, "unidades-moveis"),
    withHpuDetails({ name: "Teste de Mangueira", image: `${hpuDir}/teste-mangueira.jpg` }, "teste-mangueira"),
  ],
  cta: {
    title: "Precisa de uma unidade de potência hidráulica?",
    text: "Informe a pressão de trabalho, o fluido, o tipo de teste e o local de uso. A equipe técnica indica a unidade.",
  },
});

const pneumaticPowerDir = "/categorias/fluid/unidade-potencia-pneumatica";

categoryPages.push({
  slug: "unidade-de-potencia-pneumatica",
  category: "Unidade de potência pneumática",
  title: "Unidade de Potência Pneumática",
  image: "/categorias/fluid/unidade-de-potencia-pneumatica.jpg",
  intro: [
    "As unidades de potência pneumática projetadas e fabricadas pela MAGRAL levam basicamente amplificadores de ar comprimido, fornecidos com uma unidade de controle de ar composta por filtro, regulador de pressão com manômetro e válvula de corte de ar. A pressão de operação desejada pode ser predefinida na unidade de controle de ar, de acordo com as diferentes relações de pressão. A MAGRAL pode oferecer uma estação amplificadora de ar padrão ou uma solução personalizada.",
    "Os sistemas de pressurização MAGRAL para nitrogênio ou para uma ampla variedade de outros gases são estações de pressurização completas, prontas para conexão, que geram pressões de operação de até 2.400 bar.",
    "Esses equipamentos de pressurização servem a todos os tipos de testes e de enchimento, à recuperação de gases e a outras funções que exijam uma determinada alta pressão.",
    "A MAGRAL também oferece uma extensa linha de acessórios para todos os casos de aplicação, como pressostatos e válvulas direcionais pneumáticas ou elétricas para controle do sistema. Há ainda adaptadores de conexão, engates rápidos, filtros de pressão, mangueiras de alta pressão e válvulas de corte e de controle.",
  ],
  pdfs: [
    {
      name: "Catálogo — unidade de potência pneumática amplificadora de nitrogênio (modelo S100GBT15/75)",
      href: "/downloads/pneumatica-amplificadora-nitrogenio.pdf",
      note: "PDF em português, com 1 página. Fotos ilustrativas.",
    },
  ],
  modelsTitle: "Modelos",
  modelsText:
    "Escolha o modelo conforme a pressão, o gás e a aplicação. Nossa equipe técnica ajuda na seleção.",
  models: [
    withPneumaticPowerDetails(
      { name: "Pressurização de Nitrogênio", image: `${pneumaticPowerDir}/pressurizacao-nitrogenio.jpg` },
      "pressurizacao-nitrogenio",
    ),
    withPneumaticPowerDetails(
      { name: "Unidades Customizadas", image: `${pneumaticPowerDir}/unidades-customizadas.jpg` },
      "unidades-customizadas",
    ),
  ],
  cta: {
    title: "Precisa de uma unidade de potência pneumática?",
    text: "Informe a pressão, o gás e a aplicação. A equipe técnica indica a unidade.",
  },
});

const instDir = "/categorias/fluid/instrumentacao-processos";

categoryPages.push({
  slug: "instrumentacao-e-processos",
  category: "Produtos para instrumentação e processos",
  title: "Produtos para Instrumentação e Processos",
  image: "/categorias/fluid/instrumentacao-e-processos.jpg",
  intro: [
    "Com mais de meio século de experiência em aplicações de controle de processo e de alta pureza, as soluções de controle de fluxo e de gerenciamento de fluidos da UCT Fluid Solutions (antiga HAM-LET) atendem às exigências de um grande número de indústrias.",
    "Uma fabricação confiável, econômica e em alto volume, com insumos críticos de gás ou líquido, exige uma infraestrutura física robusta. Seja no fornecimento de gás para equipamentos de fabricação de wafers (WFE/circuitos integrados), seja nos sistemas de controle de fluidos da produção de petróleo e gás, válvulas, conexões e mangueiras são blocos de construção críticos.",
    "Atender às exigências de indústrias de alto desempenho significa conhecer a capacidade de cada peça e componente e garantir o desempenho do sistema inteiro. Dos sistemas de entrega de químicos corrosivos de alta pureza para semicondutores às soluções de alta pressão e sensíveis à temperatura para processos químicos e farmacêuticos, a UCT enfrenta aplicações complexas com desenvolvimento e fabricação de ponta a ponta.",
  ],
  modelsTitle: "Linhas de produtos",
  modelsText: "Escolha a linha para ver as características e os catálogos técnicos.",
  models: [
    withInstDetails({ name: "Conexões para Solda", image: `${instDir}/conexoes-solda.jpg` }, "conexoes-para-solda"),
    withInstDetails({ name: "Instruções de Instalação", image: `${instDir}/instrucoes-instalacao.jpg` }, "instrucoes-de-instalacao"),
    withInstDetails({ name: "Válvulas Ultra Limpas", image: `${instDir}/valvulas-ultra-limpas.jpg` }, "valvulas-ultra-limpas"),
    withInstDetails({ name: "Válvulas de Processo", image: `${instDir}/valvulas-processo.jpg` }, "valvulas-de-processo"),
    withInstDetails({ name: "Válvulas Diafragma", image: `${instDir}/valvulas-diafragma.jpg` }, "valvulas-diafragma"),
    withInstDetails({ name: "Manifolds", image: `${instDir}/manifolds.jpg` }, "manifolds"),
    withInstDetails({ name: "Manômetros", image: `${instDir}/manometros.jpg` }, "manometros"),
    withInstDetails({ name: "Mangueiras", image: `${instDir}/mangueiras.jpg` }, "mangueiras"),
    withInstDetails({ name: "Flanges Adaptadoras", image: `${instDir}/flanges-adaptadoras.jpg` }, "flanges-adaptadoras"),
    withInstDetails({ name: "Cilindro de Amostragem", image: `${instDir}/cilindro-amostragem.jpg` }, "cilindro-de-amostragem"),
    withInstDetails({ name: "Conexão Dupla Anilha", image: `${instDir}/conexao-dupla-anilha.jpg` }, "conexao-dupla-anilha"),
  ],
  cta: {
    title: "Precisa de produtos para instrumentação e processos?",
    text: "Informe a aplicação, o fluido, a pressão e as conexões. A equipe técnica indica a solução.",
  },
});

const hpValveDir = "/categorias/fluid/valvulas-alta-pressao";

categoryPages.push({
  slug: "valvulas-alta-pressao",
  category: "Válvulas para alta pressão",
  title: "Válvulas para Alta Pressão",
  image: "/categorias/fluid/valvulas-alta-pressao.jpg",
  intro: [
    "Válvulas fabricadas pela SC Hydraulic, desenvolvidas especialmente para aplicações que exigem precisão e alto desempenho.",
  ],
  applicationsTitle: "Aplicação",
  applications: ["Tipicamente aplicadas em unidades de potência hidráulica"],
  modelsTitle: "Tipos de válvula",
  modelsText:
    "Escolha a válvula conforme a função no sistema. Nossa equipe técnica ajuda na seleção.",
  models: [
    withHpValveDetails(
      { name: "Válvula Direcional com Piloto Pneumático", image: `${hpValveDir}/piloto-pneumatico.jpg` },
      "piloto-pneumatico",
    ),
    withHpValveDetails({ name: "Válvulas Direcionais", image: `${hpValveDir}/direcionais.jpg` }, "direcionais"),
    withHpValveDetails({ name: "Válvulas de Alívio", image: `${hpValveDir}/alivio.jpg` }, "alivio"),
    withHpValveDetails({ name: "Válvulas de Descarga", image: `${hpValveDir}/descarga.jpg` }, "descarga"),
    withHpValveDetails({ name: "Válvula Sequencial", image: `${hpValveDir}/sequencial.jpg` }, "sequencial"),
  ],
  cta: {
    title: "Precisa de válvulas para alta pressão?",
    text: "Informe a pressão, o fluido e a função da válvula no sistema. A equipe técnica indica o modelo.",
  },
});

export function getCategoryPage(slug: string) {
  return categoryPages.find((item) => item.slug === slug);
}

export function getCategoryModel(categorySlug: string, modelSlug: string) {
  const page = getCategoryPage(categorySlug);
  const model = page?.models.find((item) => item.slug === modelSlug && item.details);
  return page && model ? { page, model } : undefined;
}

export function getCategoryPageByName(category: string) {
  return categoryPages.find((item) => item.category === category);
}

/** Link da categoria: página própria quando existir, senão o catálogo filtrado. */
export function getCategoryHref(category: string) {
  const page = getCategoryPageByName(category);
  return page ? `/produtos/categoria/${page.slug}` : `/produtos?categoria=${encodeURIComponent(category)}`;
}
