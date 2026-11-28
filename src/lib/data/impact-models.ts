import type { ModelDetails, ModelPdf } from "./categories";

const pdf = (name: string, file: string, note?: string): ModelPdf => ({
  name,
  href: `/downloads/${file}`,
  note,
});

const genericPdfNote = "PDF com dados técnicos, dimensões e tabelas de seleção da série.";

/** Conteúdo das páginas de série da categoria "Amortecedor de impacto" (exceto a HDN). */
export const impactModelDetails: Record<string, ModelDetails> = {
  "linha-pesada-hi": {
    intro: [
      "A linha pesada HI (Heavy Industry) protege com segurança máquinas pesadas, guindastes e equipamentos durante a transferência de materiais e a movimentação de produtos. São amortecedores de grande diâmetro e alta capacidade, dimensionados individualmente para frear grandes cargas em movimento, sempre dentro dos padrões de segurança exigidos pela indústria.",
      "Aplicações típicas incluem o controle de pontes rolantes, plataformas e carros de transferência, a movimentação de grandes contêineres e paradas de segurança em transporte. Tecnologia comprovada, aliada à experiência de uma base instalada em vários países, entrega um desempenho acima do esperado.",
      "Antes da fabricação, curvas de resposta simuladas em computador reproduzem as condições reais, confirmam o desempenho e as características de amortecimento e geram projetos exclusivos, com orifícios personalizados para atender a requisitos específicos ou a mais de uma condição de operação.",
      "O retorno é feito por um sistema carregado com nitrogênio, que garante desaceleração suave e retorno positivo, sem necessidade de manutenção. A área de furo superdimensionada resulta em ótima capacidade de absorção de energia e em maiores fatores de segurança interna.",
    ],
    highlights: [
      {
        title: "Projeto individual",
        text: "Orifícios personalizados, definidos a partir de simulação por computador.",
      },
      {
        title: "Retorno a nitrogênio",
        text: "Desaceleração suave e retorno positivo, em conjunto livre de manutenção.",
      },
      {
        title: "Normas de segurança",
        text: "Projeto conforme OSHA, AISE, CMAA, DIN e FEM.",
      },
      {
        title: "Ambientes corrosivos",
        text: "Pintura epóxi especial e materiais de haste para condições agressivas.",
      },
      {
        title: "Resistente à água do mar",
        text: "Corpo cinza com epóxi em três camadas e haste de aço cromado duro.",
      },
      {
        title: "Opcionais",
        text: "Foles de proteção e cabos de segurança.",
      },
    ],
    keyFacts: [
      { label: "Energia máxima por ciclo", value: "até 4 milhões de lb-pol (≈ 450.000 Nm), em cursos padrão" },
      { label: "Modelos", value: "não ajustáveis, com orifícios personalizados" },
      { label: "Temperatura padrão", value: "aprox. -10 °C a +60 °C" },
      { label: "Com fluido e vedações opcionais", value: "-35 °C a +100 °C" },
    ],
    pdfs: [
      pdf(
        "Catálogo técnico — Amortecedores linha pesada HI",
        "amortecedor-linha-pesada-hi.pdf",
        "PDF com características, tabelas de energia e dimensões da série HI (em inglês).",
      ),
    ],
    cta: {
      title: "Precisa de um amortecedor para carga pesada?",
      text: "Envie peso, velocidade de impacto, ciclos por hora e o ambiente. A equipe técnica prepara o dimensionamento da série HI.",
    },
  },

  "glass-shock": {
    intro: [
      "Com mais de 40 anos de experiência em projeto e fabricação, o fabricante é referência mundial em produtos de absorção de energia de alto desempenho. Dessa trajetória de soluções sob medida nasceram os amortecedores para máquinas de moldagem de vidro de estação independente (IS).",
      "Eles ajudam a ampliar a capacidade produtiva e a reduzir paradas, e foram projetados para suportar produção intensa em altas temperaturas, em ambientes com poeira e sujeira.",
      "A função é amortecer o movimento do rack e suavizar o deslocamento do braço da pinça. O amortecedor fica na parte superior do mecanismo de retirada, o que permite ajustes precisos na altura dos olhos e dispensa remover o mecanismo inteiro na hora da troca.",
      "O amortecimento é totalmente ajustável: o mesmo modelo serve em várias posições da máquina, e cada unidade pode ser regulada para sua necessidade. Como as unidades são autônomas e não usam conexões externas de óleo, também eliminam possíveis pontos de vazamento.",
    ],
    highlights: [
      { title: "Para vidro de alta intensidade", text: "Preparado para temperaturas elevadas, poeira e sujeira." },
      { title: "Amortecimento ajustável", text: "Regulagem fina para cada posição da máquina." },
      { title: "Montagem acessível", text: "Fixação na parte superior do mecanismo, com ajuste à altura dos olhos." },
      { title: "Troca rápida", text: "Substituição sem remover todo o mecanismo de retirada." },
      { title: "Sem conexões externas de óleo", text: "Unidade autônoma, sem caminhos de vazamento." },
      { title: "Menos parada de máquina", text: "Mais produção e menos tempo parado." },
    ],
    pdfs: [
      pdf("Catálogo técnico — Amortecedores para fábricas de vidro", "amortecedor-glass-shock.pdf", genericPdfNote),
    ],
    cta: {
      title: "Precisa de amortecedores para máquinas de vidro?",
      text: "Informe o modelo da máquina IS e a posição de montagem. A equipe técnica indica o amortecedor adequado.",
    },
  },

  crs: {
    intro: [
      "A linha de amortecedores ajustáveis de pequeno diâmetro é uma das mais completas do mercado em modelos e acessórios de montagem. A série CRS (resistente à corrosão) agora oferece cilindro, haste e tampa do pistão em aço inoxidável 17-4PH.",
      "É uma solução segura para o meio ambiente, voltada a aplicações industriais e de lavagem em ambientes agressivos, e incorpora tecnologias de absorção de energia de alto nível.",
      "Os modelos são versões em aço inox de modelos selecionados das séries ECO e ECO OEM, nas versões ajustáveis CRS (LR) OEM e CRS OEM em 0,25M, 0,5M, 1,0M e 1,0MF.",
    ],
    highlights: [
      { title: "Inox 17-4PH", text: "Corpo externo, haste endurecida e tampa do pistão em aço inoxidável." },
      { title: "Mesmo desempenho da série ECO", text: "Dimensões, recursos e desempenho iguais aos da série ECO e ECO OEM." },
      { title: "Acessórios incluídos", text: "Contraporcas em aço inoxidável acompanham o produto." },
      { title: "Fluido padrão incluído", text: "Fluidos de grau alimentício disponíveis mediante solicitação." },
    ],
    keyFacts: [
      { label: "Material", value: "aço inoxidável 17-4PH" },
      { label: "Modelos ajustáveis", value: "CRS (LR) OEM e CRS OEM 0,25M, 0,5M, 1,0M e 1,0MF" },
      { label: "Curso", value: "10 a 25 mm, conforme modelo" },
    ],
    optionsTitle: "Ideal para ambientes agressivos",
    options: ["Médico", "Processamento de alimentos", "Embalagem", "Eletrônico", "Químico", "Marinho"],
    pdfs: [pdf("Catálogo técnico — Série CRS em aço inox", "amortecedor-crs-aco-inox.pdf", genericPdfNote)],
    cta: {
      title: "Precisa de um amortecedor em aço inox?",
      text: "Conte o ambiente, o fluido de processo e a energia envolvida. A equipe técnica indica o modelo CRS adequado.",
    },
  },

  pmxt: {
    intro: [
      "Os amortecedores hidráulicos não ajustáveis de furo médio atendem a diversas condições de energia. Por serem invioláveis, entregam desempenho consistente, ciclo após ciclo. Os modelos foram projetados para absorver o máximo de energia, protegendo o equipamento sensível contra impactos, aumentando a disponibilidade da máquina e ajudando a elevar a produtividade.",
      "A série PM usa um projeto autocompensado, que absorve energia em aplicações de baixa velocidade e alta força de acionamento. A versão Platinum PM acrescenta componentes niquelados, resistentes à corrosão, e recursos de parada positiva. Esses modelos atendem a uma ampla faixa de condições, com massas ou forças propulsoras variáveis.",
    ],
    highlights: [
      { title: "Linha não ajustável ampla", text: "Flexibilidade de tamanho e de capacidade de absorção de energia." },
      { title: "Inviolável", text: "Projeto que garante desempenho repetitivo." },
      { title: "Cilindros roscados", text: "Mais flexibilidade de montagem e maior área para dissipar calor." },
      { title: "Acabamentos especiais", text: "Opções de acabamento para a maior proteção contra corrosão." },
      { title: "Materiais sob medida", text: "Materiais e acabamentos podem ser adaptados à necessidade do cliente." },
      { title: "Qualidade ISO", text: "Operação confiável e de longa duração." },
    ],
    keyFacts: [
      { label: "Tipo", value: "hidráulico, não ajustável, autocompensado" },
      { label: "Temperatura padrão", value: "aprox. -10 °C a +80 °C" },
      { label: "Com fluido e vedações opcionais", value: "-35 °C a +100 °C" },
    ],
    pdfs: [pdf("Catálogo técnico — Série PMXT", "amortecedor-pmxt.pdf", genericPdfNote)],
  },

  pxr: {
    intro: [
      "Os amortecedores hidráulicos não ajustáveis de pequeno diâmetro da série PXR atendem a uma grande variedade de condições de energia. A linha, recém-ampliada, é inviolável e mantém desempenho consistente ciclo após ciclo, ano após ano. Os modelos absorvem o máximo de energia em um tamanho compacto e mantêm o desempenho estável durante toda a vida útil.",
      "Eles usam projeto autocompensado, que absorve energia em aplicações de baixa velocidade e alta força de acionamento. Os componentes são niquelados e resistentes à corrosão, e há recursos de parada positiva. A série atende a diferentes massas e forças propulsoras, em uma ampla gama de condições de operação.",
    ],
    highlights: [
      { title: "Corpo de aço niquelado", text: "Compatível com a diretiva RoHS." },
      { title: "Contraporca incluída", text: "Cada amortecedor acompanha uma contraporca." },
      { title: "Montagem facilitada", text: "Chaves planas ajudam a fixar o produto." },
      { title: "Câmaras pressurizadas", text: "Pode ser montado em câmaras de até 100 psi (7 bar)." },
      { title: "Parada positiva integrada", text: "Recurso de parada incorporado ao projeto." },
      { title: "Opções de grau alimentício", text: "Fluidos e vedações especiais sob consulta." },
    ],
    keyFacts: [
      { label: "Tipo", value: "hidráulico, não ajustável, compacto" },
      { label: "Temperatura padrão", value: "aprox. -10 °C a +80 °C" },
      { label: "Com fluido e vedações opcionais", value: "-35 °C a +100 °C" },
      { label: "Pressão da câmara de montagem", value: "até 100 psi (7 bar)" },
    ],
    pdfs: [pdf("Catálogo técnico — Série PXR", "amortecedor-pxr.pdf", genericPdfNote)],
  },

  eco: {
    intro: [
      "Quando o equipamento não pode parar, a série ECO oferece proteção de alta qualidade contra forças de energia prejudiciais, com durabilidade e preço competitivo. Foi o primeiro projeto de amortecedor industrial ecológico a resistir aos ambientes agressivos das aplicações mais críticas.",
      "A série foi desenvolvida com materiais e fluidos seguros para o meio ambiente. Os modelos atendem a uma grande faixa de condições, tanto em baixa velocidade com alta força de acionamento quanto em alta velocidade com baixa força.",
      "É indicada para alimentos e bebidas e para outros ambientes corrosivos em que a longevidade do produto define a vida útil da máquina. Oferece o melhor pacote de resistência à corrosão da linha padrão, com ensaio contínuo de névoa salina.",
      "Os amortecedores ECO não ajustáveis substituem os antigos modelos PRO e PM. Se você usa um desses e precisa migrar, nossa equipe técnica ajuda a encontrar o modelo equivalente.",
    ],
    highlights: [
      { title: "Materiais ecológicos", text: "Compatíveis com RoHS, óleo hidráulico biodegradável e projeto sem cobre." },
      { title: "Embalagem reciclável", text: "Materiais de embalagem recicláveis." },
      { title: "Acabamento Enicote II", text: "Compatível com RoHS, com cerca de 350 horas de névoa salina." },
      { title: "Contraporca incluída", text: "Em todos os amortecedores da série." },
      { title: "Montagem facilitada", text: "Chaves planas e possibilidade de montagem em câmaras de pressão." },
      { title: "Parada positiva integrada", text: "Parada positiva em câmaras de até 100 psi (7 bar)." },
    ],
    keyFacts: [
      { label: "Tipo", value: "hidráulico, não ajustável, inviolável" },
      { label: "Temperatura padrão", value: "aprox. -10 °C a +80 °C" },
      { label: "Com fluido e vedações opcionais", value: "-35 °C a +100 °C" },
      { label: "Proteção contra corrosão", value: "cerca de 350 horas em névoa salina" },
      { label: "Substitui", value: "modelos PRO e PM" },
    ],
    pdfs: [pdf("Catálogo técnico — Série ECO", "amortecedor-eco.pdf", genericPdfNote)],
  },

  "tk-sth": {
    intro: [
      "Os amortecedores hidráulicos de microfuro não ajustáveis atendem a várias condições de energia em um pacote pequeno. Por serem invioláveis, mantêm desempenho consistente ciclo após ciclo, absorvendo o máximo de energia, economizando espaço e oferecendo alto nível de proteção ao equipamento.",
      "A série TK tem projeto miniatura e versátil, que garante desaceleração e controle de vibração confiáveis para cargas leves, em uma ampla variedade de condições de operação.",
      "A série STH oferece a maior capacidade de absorção de energia para o seu tamanho. São amortecedores com orifícios personalizados, projetados para atender exatamente à necessidade da aplicação. Os corpos são totalmente roscados, o que dá flexibilidade nas configurações de montagem.",
    ],
    highlights: [
      { title: "Série TK", text: "Miniatura, para desaceleração e controle de vibração de cargas leves." },
      { title: "Série STH", text: "Maior capacidade de absorção de energia para o tamanho do amortecedor." },
      { title: "Orifícios personalizados", text: "STH projetada para os requisitos exatos da aplicação." },
      { title: "Corpo totalmente roscado", text: "Mais opções de montagem e de ajuste de posição." },
    ],
    pdfs: [
      pdf("Catálogo técnico TK / STH — parte 1", "amortecedor-tk-sth-1.pdf", genericPdfNote),
      pdf("Catálogo técnico TK / STH — parte 2", "amortecedor-tk-sth-2.pdf", genericPdfNote),
    ],
  },

  hp: {
    intro: [
      "A série regulável HP foi projetada para desacelerar com suavidade velocidades de até 6,10 m/s, o que a torna indicada para aplicações de alta velocidade de impacto.",
      "Os amortecedores têm o corpo totalmente roscado, várias taxas de amortecimento e acompanham duas porcas de fixação.",
    ],
    highlights: [
      { title: "Alta velocidade", text: "Desacelera com suavidade velocidades de até 6,10 m/s." },
      { title: "Corpo totalmente roscado", text: "Flexibilidade de montagem e ajuste de posição." },
      { title: "Várias taxas de amortecimento", text: "Opções para diferentes faixas de velocidade." },
      { title: "Duas porcas incluídas", text: "Fornecidos com as porcas de fixação." },
    ],
    keyFacts: [{ label: "Velocidade máxima de impacto", value: "até 6,10 m/s" }],
    pdfs: [pdf("Catálogo técnico — Série HP", "amortecedor-hp.pdf", genericPdfNote)],
  },

  oem: {
    intro: [
      "Amortecedores que se adaptam à sua aplicação. Os amortecedores hidráulicos ajustáveis de grande diâmetro foram desenvolvidos para casos em que os requisitos e os parâmetros de entrada variam ou não estão bem definidos.",
      "Basta girar o botão de ajuste para alterar a força de amortecimento e acomodar uma ampla gama de condições. A linha de grande diâmetro e seus acessórios de montagem é uma das mais completas do mercado.",
      "Os amortecedores da série OEM de grande diâmetro são totalmente reparáveis em campo.",
    ],
    highlights: [
      { title: "Ajuste por botão", text: "A força de amortecimento muda girando o botão de ajuste." },
      { title: "Para parâmetros variáveis", text: "Indicado quando as condições de impacto não estão bem definidas." },
      { title: "Linha completa", text: "Ampla variedade de modelos e acessórios de montagem." },
      { title: "Reparável em campo", text: "Todos os tamanhos podem ser reparados no local." },
    ],
    pdfs: [pdf("Catálogo técnico — Série OEM de grande diâmetro", "amortecedor-oem-grande.pdf", genericPdfNote)],
  },

  oemxt: {
    intro: [
      "Amortecedores que se adaptam à sua aplicação. A linha de amortecedores hidráulicos ajustáveis serve para casos em que os requisitos e os parâmetros de entrada variam ou não estão bem definidos. Basta girar o botão de ajuste para modificar a força de amortecimento e acomodar uma ampla gama de condições.",
      "A série OEMXT tem botão de ajuste de baixo perfil, em configurações de rosca imperial ou métrica, com cursos de 1 a 6 polegadas, para troca imediata por modelos de outros fabricantes.",
      "Há também a versão Low Range (LROEMXT), para controlar velocidades tão baixas quanto 3 pol/s e forças propulsoras de até 4.000 lb. Os amortecedores OEMXT e OEM de grande diâmetro são totalmente reparáveis em campo.",
    ],
    highlights: [
      { title: "Botão de baixo perfil", text: "Ajuste simples, com menos volume externo." },
      { title: "Rosca imperial ou métrica", text: "Configurações para intercambialidade imediata." },
      { title: "Versão LROEMXT", text: "Para velocidades baixas e forças propulsoras elevadas." },
      { title: "Reparável em campo", text: "Facilita a manutenção e reduz paradas." },
    ],
    keyFacts: [
      { label: "Curso", value: "1 a 6 polegadas (25 a 150 mm)" },
      { label: "Velocidade mínima (LROEMXT)", value: "3 pol/s (≈ 0,08 m/s)" },
      { label: "Força propulsora máxima (LROEMXT)", value: "até 4.000 lb (≈ 17.800 N)" },
    ],
    pdfs: [pdf("Catálogo técnico — Série OEMXT", "amortecedor-oemxt.pdf", genericPdfNote)],
  },

  "eco-oem": {
    intro: [
      "A série ECO OEM é a versão ajustável da linha ecológica: um projeto que respeita o meio ambiente e resiste aos ambientes agressivos das aplicações mais críticas, com alta qualidade e preço competitivo. Quando o equipamento não pode parar, ela oferece proteção e desempenho duradouros.",
      "Foi desenvolvida com materiais e fluidos seguros para o meio ambiente. Os modelos atendem a grandes faixas de massa e de força propulsora, tanto em baixa velocidade com alta força quanto em alta velocidade com baixa força.",
      "É indicada para alimentos e bebidas e para outros ambientes corrosivos em que a vida útil do produto é decisiva para a vida útil da máquina.",
    ],
    highlights: [
      { title: "Contraporca incluída", text: "Em todos os amortecedores." },
      { title: "Chaves planas", text: "Facilitam a montagem." },
      { title: "Câmaras de pressão", text: "Montagem possível em câmaras pressurizadas." },
      { title: "Parada positiva integrada", text: "Capacidade de até 100 psi (7 bar)." },
      { title: "Acabamento Enicote II", text: "Compatível com RoHS, com cerca de 350 horas de névoa salina." },
      { title: "Projeto ecológico", text: "Materiais RoHS, óleo biodegradável, sem cobre e embalagem reciclável." },
    ],
    keyFacts: [
      { label: "Tipo", value: "hidráulico, ajustável" },
      { label: "Parada positiva", value: "até 100 psi (7 bar)" },
      { label: "Proteção contra corrosão", value: "cerca de 350 horas em névoa salina" },
    ],
    pdfs: [pdf("Catálogo técnico — Série ECO OEM", "amortecedor-eco-oem.pdf", genericPdfNote)],
  },

  "batentes-de-poliuretano": {
    intro: [
      "Há mais de 40 anos, esses produtos protegem com segurança o operador do guindaste e o equipamento durante a transferência de materiais e a movimentação de produtos. Os batentes são dimensionados individualmente para frear cargas em movimento em diferentes condições, dentro dos padrões de segurança da indústria, como OSHA, AISE, CMAA, DIN e FEM.",
      "O batente é fabricado em resina de poliuretano expandido. A estrutura microcelular, com células abertas e fechadas, entrega alto desempenho, excelente elasticidade e boa absorção de energia. O material é antienvelhecimento, autoextinguível e tem longa vida útil e validade.",
      "Dentro de cada batente há uma corrente de segurança de aço, presa ao suporte metálico. Se o batente se romper em um impacto catastrófico, ela evita ferimentos e danos materiais.",
    ],
    highlights: [
      { title: "Poliuretano microcelular", text: "Alta elasticidade e absorção de energia." },
      { title: "Para uso externo", text: "Projeto robusto, antienvelhecimento e autoextinguível." },
      { title: "Corrente de segurança", text: "Aço interno preso ao suporte metálico." },
      { title: "Resistente", text: "Suporta desgaste mecânico, óleo, graxa e gasolina." },
      { title: "Montagem flexível", text: "Configurações com pinos ou com quatro parafusos." },
      { title: "Normas de segurança", text: "Projetado para OSHA, AISE, CMAA, DIN e FEM." },
    ],
    keyFacts: [{ label: "Temperatura de operação", value: "-40 °C a +80 °C" }],
    optionsTitle: "Aplicações típicas",
    options: [
      "Controle de pontes rolantes operadas por cabine",
      "Guindastes de portal e de pórtico",
      "Guindastes portuários",
      "Transelevadores",
      "Transporte de grandes contêineres",
      "Carros de transferência de panela (concha)",
    ],
    pdfs: [pdf("Catálogo técnico — Batentes de poliuretano", "batentes-de-poliuretano.pdf", genericPdfNote)],
  },

  "sopradora-de-pet": {
    intro: [
      "Fabricantes de máquinas para garrafas PET exigem amortecedores de vida útil mais longa para manter os equipamentos em operação. Os projetos atuais pedem um amortecedor de haste extensível, com montagem integrada, e foi isso que desenvolvemos.",
      "A solução é personalizada para a sopradora: tecnologia de ciclo de vida muito acima do convencional, validada em campo, que reduz a manutenção programada e os custos de substituição e ajuda a otimizar a produção.",
    ],
    highlights: [
      { title: "20 milhões de ciclos", text: "Tecnologia de ciclo de vida de alta durabilidade." },
      { title: "Desempenho 4 vezes maior", text: "Comprovado em testes de campo, contra amortecedores convencionais." },
      { title: "Produção otimizada", text: "Mais rendimento na linha de PET." },
      { title: "Menos manutenção", text: "Menor manutenção programada e custo de reposição." },
      { title: "Garantia", text: "Garantia vitalícia contra defeitos de material e de fabricação." },
    ],
    keyFacts: [
      { label: "Vida útil", value: "20 milhões de ciclos" },
      { label: "Temperatura de operação", value: "-30 °C a +100 °C" },
    ],
    pdfs: [pdf("Catálogo técnico — Amortecedores para sopradora de PET", "amortecedor-sopradora-de-pet.pdf", genericPdfNote)],
    cta: {
      title: "Precisa de amortecedores para sopradoras de PET?",
      text: "Informe o modelo da máquina e a posição de montagem. A equipe técnica indica o amortecedor ideal.",
    },
  },

  "pro-long": {
    intro: [
      "A série PRO de curso longo mantém a confiabilidade e o desempenho dos amortecedores padrão da linha, com a capacidade de absorver energia de forma suave em condições de repetição em alta velocidade, de até 4,7 m/s (185 pol/s).",
      "Com configurações de cursos longos, projetadas para cargas variadas, ela garante transições suaves e amortecimento progressivo, exigidos na transferência rápida de materiais.",
      "É ideal para aplicações de alto volume que exigem interface repetitiva com processos de moldagem.",
    ],
    highlights: [
      { title: "Controle de cargas leves", text: "Controle efetivo do movimento de componentes de baixo peso." },
      { title: "Alta velocidade", text: "Opera com impactos de até 4,7 m/s (185 pol/s)." },
      { title: "Desaceleração controlada", text: "Transferência precisa das peças e mais produtividade." },
      { title: "Curso longo", text: "Amortecimento progressivo ao longo de todo o curso." },
    ],
    keyFacts: [
      { label: "Velocidade de impacto", value: "até 4,7 m/s (185 pol/s)" },
      { label: "Capacidade de carga", value: "9 Nm a 275 Nm (75 a 2.300 lb-pol)" },
      { label: "Temperatura de operação", value: "-10 °C a +80 °C" },
    ],
    pdfs: [pdf("Catálogo técnico — PRO Long", "amortecedor-pro-long.pdf", genericPdfNote)],
  },

  "manutencao-e-reparo": {
    intro: [
      "Grande parte dos amortecedores da linha pode ser reparada. Temos kits de reparo e peças para cada modelo específico, o que prolonga a vida útil do equipamento e reduz o custo de reposição.",
      "Entre em contato com a nossa equipe e informe o modelo e as condições de uso do seu amortecedor. Fazemos o orçamento sem compromisso.",
    ],
    highlights: [
      { title: "Kits de reparo", text: "Kits e peças para cada modelo específico." },
      { title: "Menor custo", text: "Reparar costuma custar menos do que substituir." },
      { title: "Orçamento sem compromisso", text: "Fale com a equipe técnica e receba a proposta." },
    ],
    cta: {
      title: "Precisa reparar um amortecedor?",
      text: "Informe o modelo e, se possível, uma foto da etiqueta. A equipe técnica faz o orçamento dos kits e das peças.",
    },
  },

  "linha-pesada-jarret": {
    intro: [
      "A linha pesada HD deve ser escolhida quando a aplicação exige alta capacidade de absorção de energia em cargas pesadas. Aplicações típicas são paradas de segurança de empilhadeiras, guindastes, elevadores e pontes.",
      "A série Jarret segue outra tecnologia: usa as características únicas de compressão e cisalhamento de elastômeros de silicone, especialmente formulados. Assim, a absorção de energia e a função de mola de retorno ficam em uma única peça, sem precisar de mola a gás ou mecânica para o retorno.",
    ],
    highlights: [
      { title: "Projeto simples", text: "Absorção e retorno em uma única unidade." },
      { title: "Alta confiabilidade", text: "Menos componentes e menos pontos de falha." },
      { title: "Alto coeficiente de amortecimento", text: "Boa capacidade de dissipar energia." },
      { title: "Baixa sensibilidade à temperatura", text: "Desempenho estável em diferentes climas." },
    ],
    optionsTitle: "Aplicações",
    options: [
      "Defesa",
      "Automotivo",
      "Ferroviário",
      "Movimentação de materiais",
      "Naval",
      "Papel e celulose",
      "Produção e processamento de metais",
    ],
    pdfs: [pdf("Catálogo técnico — Linha pesada Jarret", "amortecedor-linha-pesada-jarret.pdf", genericPdfNote)],
  },
};
