import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Isoladores de vibração" (linha AMC MECANOCAUCHO). */
export const vibrationIsolatorModelDetails: Record<string, ModelDetails> = {
  "wire-rope-fzm": {
    intro: [
      "Esta página reúne dois suportes antivibração totalmente metálicos: o Wire Rope e o FZM.",
      "O suporte Wire Rope é formado por dois discos de alumínio unidos por voltas toroidais de cabo de aço inox. A montagem é simples, e o desenho compacto e simétrico dá rigidez radial constante em todas as direções, sem necessidade de alinhamento radial. Por ter baixa rigidez, é indicado para cargas estáticas pequenas e alto nível de isolamento. Ele limita a deflexão em compressão, tração e na direção radial, o que dá estabilidade ao equipamento suspenso e permite que suporte entradas de choque.",
      "O suporte FZM é ideal para aplicações móveis e para locais com altas temperaturas, de até 300 °C. Seu desenho dá rigidez de tração e de compressão muito parecidas, útil quando a vibração vertical predomina. A campânula é de alumínio fundido, com malha de aço inox e dispositivo de segurança contra tração, e resiste bem a ambientes marinhos corrosivos.",
    ],
    highlights: [
      { title: "Totalmente metálicos", text: "Protegidos contra envelhecimento e corrosão." },
      { title: "Rigidez radial constante", text: "O Wire Rope dispensa alinhamento radial na montagem." },
      { title: "Estabilidade e choque", text: "A deflexão limitada mantém o equipamento estável e suporta impactos." },
      { title: "FZM para alta temperatura", text: "Resiste a até 300 °C e traz dispositivo de segurança à tração." },
      { title: "Baixa amplificação na ressonância", text: "A malha de aço inox amortece e estabiliza o conjunto suspenso." },
    ],
    keyFacts: [
      { label: "Wire Rope — cargas estáticas máximas", value: "de 2 kg a 200 kg, conforme o tipo" },
      { label: "FZM — carga por suporte", value: "120, 180 ou 250 kg (FZM 100-015, -023 e -028)" },
      { label: "FZM — temperatura", value: "até 300 °C" },
      { label: "Materiais", value: "alumínio, cabo e malha de aço inox" },
    ],
    optionsTitle: "Aplicações",
    options: [
      "Equipamentos de bordo em navios, trens e veículos rodoviários",
      "Motores, bombas e grupos geradores",
      "Tubulações e sistemas de escape",
      "Equipamentos pequenos e sensíveis que exigem alto isolamento",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Wire Rope e FZM",
        href: "/downloads/isoladores-vibracao-wire-rope-fzm.pdf",
        note: "PDF em inglês com tipos, dimensões, curvas de carga e deflexão e frequências naturais.",
      },
    ],
  },

  "suporte-tubulacoes": {
    intro: [
      "Os suportes para tubulações isolam tubos rígidos ou flexíveis, tanto em aplicações estáticas quanto dinâmicas. A linha usa o Akustik Pipe, com peça de Sylomer® de furo duplo protegida por um invólucro de aço.",
      "O Sylomer® é de fácil remoção, e há um único furo de fixação. Isso torna a instalação rápida e reduz a transmissão de ruído e vibração da tubulação para a estrutura.",
    ],
    highlights: [
      { title: "Montagem simples", text: "Um único furo de fixação e peça de Sylomer® removível." },
      { title: "Para tubos rígidos e flexíveis", text: "Atende a aplicações estáticas e dinâmicas." },
      { title: "Excelente isolamento de ruído", text: "O Sylomer® é um material microcelular de alto amortecimento." },
      { title: "Vários diâmetros", text: "Versões para tubos de 5/8\" a 1-3/8\"." },
    ],
    keyFacts: [
      { label: "Construção", value: "peça de Sylomer® de furo duplo em invólucro de aço" },
      { label: "Diâmetros de tubo", value: "de 5/8\" (15 mm) a 1-3/8\" (32 mm), conforme o tipo" },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Suportes para tubulações",
        href: "/downloads/isoladores-vibracao-suporte-tubulacoes.pdf",
        note: "PDF em inglês com tipos, dimensões, curvas de carga e deflexão e frequência natural.",
      },
    ],
  },

  "sh-carga-pesada": {
    intro: [
      "Cada suporte SH tem duas placas externas quadradas e reforçadas, com furos de fixação nos cantos, coladas a camadas circulares de borracha perfilada separadas por placas intermediárias.",
      "Os suportes SH dão alta capacidade de carga estática e de choque em compressão, com deflexão mínima e baixa rigidez ao cisalhamento. Foram projetados para uso pesado de longa duração, em 3 durezas e vários tamanhos, para cargas de compressão entre 2 e 40 toneladas por suporte.",
      "A alta capacidade de compressão, a baixa rigidez ao cisalhamento e a altura de instalação reduzida os tornam ideais para rolos vibratórios, moinhos, prensas, máquinas pesadas e peneiras alimentadoras. Pela grande capacidade de carga, também são usados como apoios pontuais no isolamento de vibração de estruturas de edifícios.",
    ],
    highlights: [
      { title: "Alta carga com pouca deflexão", text: "Suporta cargas estáticas e de choque em compressão." },
      { title: "Baixa rigidez ao cisalhamento", text: "Mantém o isolamento mesmo com movimento lateral." },
      { title: "Altura reduzida", text: "Instalação em espaços onde a altura é limitada." },
      { title: "Tamanhos e durezas", text: "Modelos SH 125, 150, 200 e 300, de 45 a 70 Shore." },
    ],
    keyFacts: [
      { label: "Carga por suporte", value: "de 2 a 40 toneladas em compressão" },
      { label: "SH 125", value: "2.250 kg (45 Sh) e 4.500 kg (60 Sh)" },
      { label: "SH 150", value: "3.750 kg (45 Sh) e 7.500 kg (60 Sh)" },
      { label: "SH 200", value: "6.000 kg (45 Sh) e 12.000 kg (60 Sh)" },
      { label: "SH 300", value: "15.000 kg (45 Sh), 30.000 kg (60 Sh) e 40.000 kg (70 Sh)" },
    ],
    optionsTitle: "Aplicações",
    options: [
      "Rolos vibratórios",
      "Moinhos e prensas",
      "Máquinas pesadas",
      "Peneiras alimentadoras",
      "Apoios pontuais para estruturas de edifícios",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Série SH (carga pesada)",
        href: "/downloads/isoladores-vibracao-sh-carga-pesada.pdf",
        note: "PDF em inglês com dimensões, códigos, cargas máximas e curvas de deflexão.",
      },
    ],
  },

  "nf-suporte-nivelador": {
    intro: [
      "Os suportes com nivelador são usados quando máquinas leves ou pesadas não são fixadas ao piso ou ao solo. O sistema de ajuste de altura permite nivelar o equipamento e, ao mesmo tempo, isolar as áreas vizinhas da vibração e reduzir o ruído.",
      "A linha reúne as séries NF e NFR, para cargas de 320 a 7.000 kg, e os tipos SV, SX, JT, SM e SV baixo, para cargas menores e médias.",
    ],
    highlights: [
      { title: "Nivelamento da máquina", text: "Ajuste de altura sem fixação ao piso." },
      { title: "Menos ruído e vibração", text: "Isola o equipamento do piso e das áreas vizinhas." },
      { title: "Ampla faixa de carga", text: "De 20 kg (série SV) a 7.000 kg (NF-250)." },
      { title: "Opção em inox", text: "Alguns tipos podem ser fornecidos em aço inoxidável." },
    ],
    keyFacts: [
      { label: "Série NF", value: "NF-65 a NF-250, de 320 a 7.000 kg por suporte" },
      { label: "Série NFR", value: "NFR-85 a NFR-200, de 650 a 3.700 kg por suporte" },
      { label: "Série SV", value: "tipos 000 a 7, de 20 a 3.750 kg por suporte" },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — NF e suportes com nivelador",
        href: "/downloads/isoladores-vibracao-nf-suporte-nivelador.pdf",
        note: "PDF em inglês com tipos, dimensões, cargas e códigos.",
      },
    ],
  },

  "mola-elastomerica": {
    intro: [
      "As molas elastoméricas são feitas de borracha e tecido e dão longa vida útil, mais produtividade, troca rápida e operação praticamente livre de manutenção.",
      "Podem substituir as molas helicoidais de aço ou funcionar como um dispositivo antivibração adicional. Ao contrário das molas de aço, não se deterioram em ambientes úmidos ou corrosivos.",
    ],
    highlights: [
      { title: "Longa vida útil", text: "Operação praticamente livre de manutenção." },
      { title: "Troca rápida", text: "Reduz o tempo de parada para reposição." },
      { title: "Resistente à corrosão", text: "Não se deteriora em ambientes úmidos ou corrosivos." },
      { title: "Substitui a mola de aço", text: "Também pode ser usada como proteção antivibração adicional." },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Molas elastoméricas",
        href: "/downloads/isoladores-vibracao-mola-elastomerica.pdf",
        note: "PDF em inglês com tipos, dimensões, cargas, frequências e códigos.",
      },
    ],
  },

  "drd-dsd-atp": {
    intro: [
      "Estas três séries de suportes de borracha e metal cobrem a maior parte das máquinas industriais. Em todas, a carga indicada é o valor estático máximo, e os suportes aguentam sobrecargas dinâmicas ocasionais.",
      "O DRD é o suporte tipo coifa para máquinas com amplitude média, em 7 tamanhos (de DRD 45 a DRD 250) e 3 durezas: 45, 60 e 75 Shore. Pode ser usado com as coifas de proteção, que distribuem a carga nas sobrecargas e protegem contra respingos de óleo.",
      "O DSD oferece excelente flexibilidade radial e axial, indicado para suspender máquinas em que a vibração ocorre nos planos vertical e horizontal. É formado por duas peças metálicas planas: a superior, circular, com furo roscado ou porca soldada, e a inferior, oval, com dois furos de fixação. Serve bem para ventiladores, bombas, motores elétricos, conversores e equipamentos de HVAC.",
      "O ATP isola vibrações de média e alta frequência em máquinas industriais, grupos geradores, motobombas, motocompressores e unidades hidráulicas. A parte metálica superior, em forma de copo, protege a borracha contra óleo, graxa, combustível e poeira. A rigidez radial é 4 vezes a axial, o que dá boa resistência a choques laterais.",
    ],
    highlights: [
      { title: "DRD", text: "Suporte tipo coifa, de 20 a 3.150 kg por suporte." },
      { title: "DSD", text: "Rigidez parecida na vertical e na horizontal, ideal contra vibrações aleatórias." },
      { title: "ATP", text: "Copo metálico que protege a borracha, com rigidez radial 4 vezes a axial." },
      { title: "Borracha natural", text: "Composto com boa resistência ao envelhecimento." },
    ],
    keyFacts: [
      { label: "DRD — tamanhos", value: "DRD 45, 65, 85, 90, 130, 170 e 250" },
      { label: "DRD — dureza", value: "45, 60 e 75 Shore" },
      { label: "DSD — carga por suporte", value: "de 4 a 1.250 kg (DSD 40 a DSD 200)" },
      { label: "ATP — frequências", value: "média e alta" },
    ],
    optionsTitle: "Aplicações",
    options: [
      "Ventiladores, bombas e motores elétricos",
      "Equipamentos de HVAC",
      "Grupos geradores e motobombas",
      "Motocompressores e unidades hidráulicas",
      "Unidades auxiliares marítimas",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — DRD, DSD e ATP",
        href: "/downloads/isoladores-vibracao-drd-dsd-atp.pdf",
        note: "PDF em inglês com dimensões, cargas, durezas, curvas de deflexão e frequência natural.",
      },
    ],
  },

  "bucha-acoplamentos": {
    intro: [
      "A linha reúne buchas de borracha e metal e acoplamentos elásticos, usados para unir peças e, ao mesmo tempo, absorver vibração.",
      "As buchas são especificadas por seu desempenho em torção, carga axial e carga radial. Há também buchas excêntricas, com modelos de maior diâmetro e proteção lateral, em borracha natural de 50 a 60 Shore.",
    ],
    highlights: [
      { title: "Absorvem vibração", text: "A borracha amortece e protege as peças vizinhas." },
      { title: "Dados de torção e carga", text: "Torque, ângulo, carga axial e carga radial máximos por tipo." },
      { title: "Buchas excêntricas", text: "Modelos de diâmetro maior, com amortecedor lateral." },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Buchas e acoplamentos",
        href: "/downloads/isoladores-vibracao-bucha-acoplamentos.pdf",
        note: "PDF em inglês com tipos, dimensões, cargas e códigos.",
      },
    ],
  },

  "brb-bsb-md-marines": {
    intro: [
      "Os suportes das séries BRB, BSB, MD e Marine são soluções de borracha e metal para motores, geradores e máquinas em geral, com destaque para aplicações navais. São suportes tipo coifa, que devem ser instalados entre duas superfícies paralelas e perfeitamente planas.",
      "A linha tem tipos aprovados por sociedades classificadoras, e os suportes Marine Small, Medium, Large e XL, BSB e BRB têm certificado de aprovação da Lloyd's Register para uso em ambiente marítimo. O catálogo também traz as certificações DNV, ABS e BV.",
      "O BSB, por exemplo, vai do BSB 60 ao BSB 220, com cargas de algumas centenas de quilos até 5.000 kg por suporte, em durezas de 40 a 70 Shore.",
    ],
    highlights: [
      { title: "Uso naval", text: "Certificados para ambiente marítimo, incluindo Lloyd's Register." },
      { title: "Várias durezas", text: "De 40 a 70 Shore, para ajustar a rigidez à carga." },
      { title: "Torque de aperto definido", text: "Tabela de torque para os parafusos de fixação, de M8 a M24." },
      { title: "Alta capacidade", text: "Do BSB 60 ao BSB 220, até 5.000 kg por suporte." },
    ],
    keyFacts: [
      { label: "Certificações", value: "DNV, ABS, Lloyd's Register e BV" },
      { label: "BSB 220 — carga", value: "2.500 a 5.000 kg (40 a 70 Sh)" },
      { label: "Torque de aperto M8 a M24", value: "16, 32, 55, 125, 190 e 285 Nm" },
    ],
    optionsTitle: "Recomendações de instalação",
    options: [
      "Instalar entre superfícies rígidas, planas e paralelas",
      "Evitar que o suporte trabalhe inclinado ou torcido",
      "Distribuir a carga de forma uniforme entre os suportes",
      "Conferir o alinhamento 48 horas após a instalação",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — BRB, BSB, MD e Marine",
        href: "/downloads/isoladores-vibracao-brb-bsb-md-marines.pdf",
        note: "PDF em inglês com tipos, dimensões, cargas, curvas e certificados.",
      },
    ],
  },

  bobinas: {
    intro: [
      "As bobinas de borracha e metal têm alta elasticidade, principalmente na direção transversal, e custo baixo. A borracha trabalha em compressão ou cisalhamento, conforme a posição da instalação, e a elasticidade é bem maior nas direções paralelas às armaduras do que na perpendicular.",
      "A fixação é feita com porcas ou parafusos, conforme o modelo, com uma parte presa ao chassi fixo e a outra à máquina suspensa. São indicadas para motobombas pequenas, motoventiladores, secadores, peneiras, compactadores, máquinas de lavar, motores elétricos, painéis de controle de bordo, aparelhos de medição, gabinetes e até microfones e lâmpadas fluorescentes.",
    ],
    highlights: [
      { title: "Alta elasticidade", text: "Principalmente na direção transversal." },
      { title: "Econômicas", text: "Boa solução para equipamentos leves e pequenos." },
      { title: "Compressão ou cisalhamento", text: "A borracha trabalha conforme a posição de montagem." },
      { title: "Muitos tamanhos", text: "Tipo A, de 12,5 mm a 80 mm de diâmetro ou mais." },
    ],
    optionsTitle: "Aplicações",
    options: [
      "Motobombas e motoventiladores pequenos",
      "Secadores, peneiras e compactadores",
      "Máquinas de lavar e motores elétricos",
      "Painéis de controle e gabinetes",
      "Aparelhos de medição",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Bobinas",
        href: "/downloads/isoladores-vibracao-bobinas.pdf",
        note: "PDF em inglês com tipos, dimensões, cargas de compressão e de cisalhamento e códigos.",
      },
    ],
  },

  "blocos-mantas": {
    intro: [
      "Os blocos e as mantas de borracha são a solução simples e econômica para isolar vibrações sob máquinas e equipamentos leves. São colocados entre a máquina e o piso, em placas ou peças cortadas.",
      "A linha inclui mantas de 300 × 300 mm (até 4 kg/cm²) e de 400 × 400 mm (até 6 kg/cm²), além de blocos de vários tipos. O catálogo também traz sistemas de ajuste de altura (HI-SEC, com pino e padrão) para modernizar instalações já existentes.",
    ],
    highlights: [
      { title: "Fácil de instalar", text: "Aplicação direta entre a máquina e o piso." },
      { title: "Econômico", text: "Boa relação entre custo e isolamento." },
      { title: "Mantas e blocos", text: "Formatos de 300 × 300 mm e 400 × 400 mm, além de blocos." },
      { title: "Ajuste de altura", text: "Sistemas HI-SEC, pino (stud) e padrão para nivelar o equipamento." },
    ],
    keyFacts: [
      { label: "Manta 300 × 300", value: "até 4 kg/cm², 8 mm de espessura" },
      { label: "Manta 400 × 400", value: "até 6 kg/cm², 12 mm de espessura" },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Blocos e mantas",
        href: "/downloads/isoladores-vibracao-blocos-mantas.pdf",
        note: "PDF em inglês com tipos, cargas máximas, dimensões e sistemas de ajuste de altura.",
      },
    ],
  },

  "isolador-tubulacoes": {
    intro: [
      "O Akustik Pipe é composto por uma peça de Sylomer® de furo duplo envolvida por um invólucro de aço.",
      "A montagem é muito simples, graças à peça de Sylomer® facilmente removível e ao único furo de fixação. A distância não coberta pelo invólucro define a pré-carga do Akustik Pipe: o parafuso é apertado até que o invólucro encoste firmemente na base.",
      "Os Akustik Pipes são especialmente indicados para isolar tubos rígidos ou flexíveis, tanto em aplicações estáticas quanto dinâmicas.",
    ],
    highlights: [
      { title: "Design compacto", text: "Ocupa pouco espaço na instalação." },
      { title: "À prova de falhas", text: "O invólucro de aço mantém o conjunto seguro." },
      { title: "Montagem multidirecional", text: "Pode ser instalado em várias posições." },
      { title: "Excelente isolamento de ruído", text: "Sylomer® microcelular com alto amortecimento." },
      { title: "Resistente à corrosão", text: "Adequado para ambientes agressivos." },
      { title: "Sem manutenção e sem envelhecimento", text: "Vida útil longa, sem necessidade de cuidados." },
    ],
    optionsTitle: "Aplicações típicas",
    options: [
      "Máquinas de construção",
      "Equipamentos de mineração",
      "Veículos",
      "Equipamentos HVAC",
      "Equipamentos hidráulicos",
      "Equipamentos embarcados",
      "Indústria naval",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Akustik Pipe",
        href: "/downloads/isoladores-vibracao-isolador-tubulacoes.pdf",
        note: "PDF em espanhol e inglês com dimensões, diâmetros de tubo e códigos.",
      },
    ],
  },

  "placas-sylomer": {
    intro: [
      "O Sylomer® é um material de estrutura celular mista. É mais do que um material de excelente elasticidade: é a melhor solução para isolar vibrações e ruídos propagados por estruturas sólidas, graças a vários fatores do seu projeto.",
      "Por ser microcelular, não precisa de espaços livres para expansão, como os elastômeros compactos. Os esforços de cisalhamento não são críticos, o que dá estabilidade de posição. É fácil de instalar, resiste a óleos, ácidos diluídos e bases, e mantém a elasticidade em baixas temperaturas.",
      "As placas têm espessuras de 12, 25, 37 e 50 mm, com compressão de 25 a 40%. Podem ser adaptadas a várias construções: uma via férrea, um edifício ou o chumbamento de uma máquina. Cargas estáticas e dinâmicas são os critérios mais importantes na escolha da referência.",
      "Os limites de carga vão de 100 kg/cm² a 1.000 t/m², conforme a densidade da placa. São 6 referências com densidades diferentes, que oferecem diferentes características elásticas de carga. O Sylomer® tem altíssima capacidade de absorção de vibração e mínima amplificação na ressonância. É usado geralmente em grandes superfícies, onde a vibração é transmitida com baixa densidade de energia. Todos os materiais passam por teste dinâmico antes do envio.",
    ],
    highlights: [
      { title: "Microcelular", text: "Não exige espaços livres para expansão." },
      { title: "Estável", text: "Os esforços de cisalhamento não são críticos." },
      { title: "Resistente", text: "Suporta óleos, ácidos diluídos e bases, e mantém a elasticidade no frio." },
      { title: "Baixa amplificação", text: "Mínima amplificação na ressonância e alta absorção de vibração." },
      { title: "Testado", text: "Cada material passa por teste dinâmico antes do envio." },
    ],
    keyFacts: [
      { label: "Espessuras", value: "12, 25, 37 e 50 mm" },
      { label: "Compressão", value: "de 25 a 40%" },
      { label: "Limites de carga", value: "de 100 kg/cm² a 1.000 t/m², conforme a densidade" },
      { label: "Referências", value: "6, com densidades diferentes" },
    ],
    optionsTitle: "Onde usar",
    options: [
      "Vias férreas",
      "Edifícios",
      "Chumbamento de máquinas",
      "Grandes superfícies de apoio",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Sylomer®",
        href: "/downloads/isoladores-vibracao-placas-sylomer.pdf",
        note: "PDF em espanhol, com 64 páginas, sobre as propriedades e as aplicações do Sylomer®.",
      },
    ],
  },

  "mola-elastomerica-reforcada": {
    intro: [
      "Os suportes de manta e borracha Mecanocaucho dão longa vida útil, mais produtividade, troca rápida e funcionamento praticamente livre de manutenção.",
      "Podem substituir as molas helicoidais metálicas tradicionais ou ser um dispositivo antivibração adicional. A diferença para as molas de aço é que não se deterioram em ambientes úmidos e corrosivos.",
      "As baixas frequências naturais dão excelente isolamento das frequências de excitação. O uso também reduz de forma importante o ruído e a vibração do equipamento, aumentando a vida útil. A aplicação típica é em peneiras vibratórias.",
    ],
    highlights: [
      { title: "Frequências naturais baixas", text: "Excelente isolamento das frequências de excitação." },
      { title: "Menos ruído e vibração", text: "Aumenta a vida útil do equipamento." },
      { title: "Livre de manutenção", text: "Troca rápida e operação sem cuidados." },
      { title: "Resistente à corrosão", text: "Não se deteriora em ambientes úmidos e corrosivos." },
    ],
    keyFacts: [
      { label: "Temperatura de trabalho", value: "-40 °C a +75 °C" },
      { label: "Aplicação típica", value: "peneiras vibratórias" },
    ],
    video: {
      id: "Nap_VoWb1Kw",
      title: "Isolador de mola elastomérica reforçada em funcionamento",
      text: "Veja o isolador de mola elastomérica reforçada em funcionamento.",
    },
    pdfs: [
      {
        name: "Ficha técnica — Mola elastomérica reforçada",
        href: "/downloads/isoladores-vibracao-mola-elastomerica-reforcada.pdf",
        note: "PDF em português com descrição, características e dados do suporte metálico padrão.",
      },
    ],
    cta: {
      title: "Problemas com a mola elastomérica reforçada?",
      text: "A MAGRAL tem uma solução. Fale com a equipe técnica.",
    },
  },

  akustic: {
    intro: [
      "Os isoladores de vibração Akustik são fabricados em poliuretano microcelular (Sylomer®) e usados em tetos falsos, forros, paredes e pisos.",
      "A linha Akustik + Sylomer® é uma solução para as fixações antivibração de forros falsos e de elementos que precisam ser suspensos. Atenua as vibrações e reduz o ruído que se propaga pelas estruturas. O Sylomer® é um poliuretano microcelular criado para isolar vibração e dá mais amortecimento do que os elastômeros tradicionais.",
    ],
    highlights: [
      { title: "Poliuretano microcelular", text: "Maior amortecimento que os elastômeros tradicionais." },
      { title: "Para forros e tetos", text: "Isola tetos falsos e elementos suspensos." },
      { title: "Para paredes e pisos", text: "Reduz o ruído propagado pela estrutura." },
    ],
    optionsTitle: "Onde usar",
    options: ["Tetos falsos", "Forros", "Paredes", "Pisos"],
    pdfs: [
      {
        name: "Catálogo técnico — Akustik + Sylomer®",
        href: "/downloads/isoladores-vibracao-akustic.pdf",
        note: "PDF em inglês, com 37 páginas, sobre os suportes de redução de ruído.",
      },
    ],
  },

  "mola-helicoidal": {
    intro: [
      "Fabricados pela empresa espanhola AMC e distribuídos no Brasil pela MAGRAL, os isoladores de vibração de mola helicoidal VIBRABSORBER® são eficazes em situações de média e alta frequência.",
      "Há modelos para compressão (de 2 a 6.700 kg por peça) e para tração (de 2 a 700 kg), ideais para suportar dispositivos no teto. Cada suporte pode ter de 1 a 2 molas.",
      "Por dentro, o suporte tem um cone duplo invertido que limita a compressão da mola em caso de sobrecarga inesperada, funcionando como batente mecânico de fim de curso. Também são usados em aplicações antissísmicas.",
    ],
    highlights: [
      { title: "Média e alta frequência", text: "Isolamento eficaz nessas faixas." },
      { title: "Compressão e tração", text: "Modelos para apoio no piso e para suspensão no teto." },
      { title: "Batente de segurança", text: "O cone duplo invertido limita a compressão em sobrecargas." },
      { title: "Antissísmico", text: "Também usado em aplicações contra tremores." },
    ],
    keyFacts: [
      { label: "Carga em compressão", value: "de 2 a 6.700 kg por peça" },
      { label: "Carga em tração", value: "de 2 a 700 kg por peça" },
      { label: "Número de molas", value: "1 ou 2 por suporte" },
    ],
    pdfs: [
      {
        name: "Catálogo geral — Vibrabsorber",
        href: "/downloads/isoladores-vibracao-mola-helicoidal.pdf",
        note: "PDF em espanhol, com 30 páginas, sobre as séries AMC e o isolamento vibratório.",
      },
    ],
  },
};
