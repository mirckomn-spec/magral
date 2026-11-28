import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Molas pneumáticas". */
export const airSpringModelDetails: Record<string, ModelDetails> = {
  "bolsas-pantografos": {
    intro: [
      "A Rubena®, distribuída com exclusividade no Brasil pela MAGRAL®, é especialista em molas pneumáticas para suspensões de carros de metrô e para pantógrafos de coleta de corrente elétrica.",
      "No transporte eletrificado, é essencial manter contato e pressão constantes entre o coletor de corrente e o fio catenário. A interrupção do circuito e os arcos elétricos causam danos e desgaste prematuro. Só que a distância entre a locomotiva e o fio catenário nunca é constante: irregularidades e curvas da via, variações de temperatura, flecha do cabo e vibrações em alta velocidade fazem essa distância variar dentro de uma faixa. Diferentes arranjos de molas pneumáticas resolvem esse problema com eficiência, graças às suas propriedades únicas.",
      "Ao alterar a pressão na mola pneumática Rubena®, é possível variar a altura, manter a pressão do coletor no fio catenário, manter o nível e controlar as vibrações, mesmo em altas velocidades. Estratégias parecidas servem para outros veículos de transporte de massa, como bondes e trólebus.",
    ],
    highlights: [
      { title: "Altura variável", text: "A pressão interna ajusta a altura do conjunto." },
      { title: "Contato constante", text: "Mantém a pressão do coletor sobre o fio catenário." },
      { title: "Controle de vibração", text: "Mantém o nível e atenua vibrações em alta velocidade." },
      { title: "Outros veículos", text: "Também aplicável a bondes, trólebus e suspensões de metrô." },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Bolsas para pantógrafos (Rubena®)",
        href: "/downloads/molas-pneumaticas-bolsas-pantografos.pdf",
        note: "PDF em inglês, com 33 páginas, sobre foles pneumáticos e atuadores para pantógrafos.",
      },
    ],
    cta: {
      title: "Precisa de bolsas pneumáticas para pantógrafos?",
      text: "Informe o tipo de veículo, o curso e a pressão disponível. A equipe técnica indica o modelo.",
    },
  },

  "tampa-aco-inox": {
    intro: [
      "A MAGRAL, distribuidora exclusiva no Brasil das molas pneumáticas industriais Contitech, apresenta a nova família de modelos com tampas de aço inox, ideais para aplicações que exigem durabilidade e limpeza.",
      "São atuadores pneumáticos robustos e estanques, com pressão nominal de até 8 bar, para aplicações exigentes em que há contato com meios agressivos. As peças metálicas e o fole de borracha foram combinados para atender a uma ampla variedade de exigências.",
    ],
    highlights: [
      { title: "Aço inox 1.4301", text: "Tampas de ligação em aço inoxidável." },
      { title: "Resistência à corrosão", text: "Alta resistência a ácidos, produtos químicos e agentes de limpeza." },
      { title: "Durável", text: "Alta resistência ao desgaste e consumo reduzido de recursos." },
      { title: "Livre de manutenção", text: "Sem efeito antiderrapante (stick-slip)." },
      { title: "Baixa altura de bloco", text: "Ocupa pouco espaço na instalação." },
      { title: "Flexibilidade lateral", text: "Permite movimento angular." },
    ],
    keyFacts: [
      { label: "Material das tampas", value: "aço inoxidável 1.4301" },
      { label: "Pressão nominal", value: "até 8 bar" },
      { label: "Entrada de ar", value: "rosca M8 (conforme a versão)" },
    ],
    optionsTitle: "Aplicações típicas",
    options: [
      "Offshore",
      "Indústria de alimentos",
      "Indústria farmacêutica e de processamento",
      "Indústria química",
      "Indústria de celulose e papel",
      "Indústria de bem-estar (wellness)",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Atuadores com componentes de aço inox",
        href: "/downloads/molas-pneumaticas-tampa-aco-inox.pdf",
        note: "PDF em inglês com versões de conexão, dimensões e dados técnicos.",
      },
    ],
  },

  "valvula-controle": {
    intro: [
      "A válvula de controle de altura e nivelamento fornecida pela MAGRAL é um dispositivo mecânico que injeta ou exaure o ar de um sistema de suspensão pneumática quando detecta variação de carga ou de altura. Ela responde às mudanças dinâmicas do sistema.",
      "Quando a carga é colocada no equipamento, o braço de nivelamento sai da posição neutra para a superior (entrada de ar). Isso abre a válvula e permite a passagem de ar do reservatório ou da linha para as molas pneumáticas, até o braço voltar à posição neutra. Quando a carga é retirada, o braço vai para a posição inferior (exaustão), que abre a saída de ar da mola até o braço voltar de novo à posição neutra.",
    ],
    highlights: [
      { title: "Nivelamento automático", text: "Mantém a altura do equipamento com carga variável." },
      { title: "Resposta dinâmica", text: "Injeta ou exaure ar conforme a variação detectada." },
      { title: "Instalação à direita ou à esquerda", text: "Basta girar o braço de nivelamento 180°." },
      { title: "Conexões instantâneas", text: "Para tubo de 3/8\"." },
    ],
    keyFacts: [
      { label: "Pressão mínima da linha para o ajuste", value: "75 psi (5,1 kgf/cm²)" },
      { label: "Conexão", value: "instantânea para tubo de 3/8\"" },
      { label: "Ângulo ideal entre as barras", value: "cerca de 45° na posição inferior ou superior" },
      { label: "Exaustão", value: "instalar para o lado ou para baixo" },
    ],
    pdfs: [
      {
        name: "Instruções — Válvula de controle de altura e nivelamento",
        href: "/downloads/molas-pneumaticas-valvula-controle.pdf",
        note: "PDF em português com funcionamento, montagem, lista de componentes e ajuste no sistema.",
      },
    ],
    cta: {
      title: "Precisa de uma válvula de nivelamento?",
      text: "Informe o tipo de suspensão, a carga e a pressão da linha. A equipe técnica indica a válvula e o arranjo.",
    },
  },

  "convolucao-tripla": {
    intro: [
      "A mola pneumática de convolução tripla tem três foles de borracha reforçada, o que dá um curso maior em relação à altura comprimida.",
      "No PDF, em dados técnicos, estão os modelos mais indicados para esse tipo de mola. Consulte também os estilos de fixação.",
    ],
    highlights: [
      { title: "Três foles", text: "Maior curso útil para a mesma altura comprimida." },
      { title: "Atuação e isolamento", text: "Funciona como atuador ou como isolador de vibração." },
    ],
    pdfs: [
      {
        name: "Dados técnicos — Convolução tripla",
        href: "/downloads/molas-pneumaticas-convolucao-tripla.pdf",
        note: "PDF com os modelos e os dados técnicos desse tipo de mola.",
      },
    ],
  },

  "convolucao-dupla": {
    intro: [
      "As molas pneumáticas convolutas, também chamadas de molas tipo fole, são feitas de borracha reforçada com fio metálico resistente e têm um ou dois “foles”. Assim como nas molas tipo manga, anéis de crimpagem prendem a bolsa às tampas.",
      "O diâmetro maior das molas convolutas dá alta capacidade de carga e capacidade extra de elevação. São as mais indicadas para equipamentos de serviço médio a pesado.",
      "As bolsas de convolução dupla são as mais usadas na indústria, porque o formato permite levantar mais peso com menos pressão de ar em comparação com as bolsas tipo manga.",
    ],
    highlights: [
      { title: "Alta capacidade de carga", text: "O diâmetro maior permite elevar mais peso." },
      { title: "Menos pressão de ar", text: "Levanta mais carga com pressão menor do que o tipo manga." },
      { title: "Para serviço médio a pesado", text: "Indicada para equipamentos exigentes." },
      { title: "Borracha reforçada", text: "Reforço com fio metálico e anéis de crimpagem nas tampas." },
    ],
    pdfs: [
      {
        name: "Dados técnicos — Convolução dupla",
        href: "/downloads/molas-pneumaticas-convolucao-dupla.pdf",
        note: "PDF com os modelos e os dados técnicos desse tipo de mola.",
      },
    ],
  },

  "convolucao-simples": {
    intro: [
      "A mola pneumática de convolução simples tem um único fole de borracha reforçada, em formato compacto.",
      "No PDF, em dados técnicos, estão os modelos mais indicados para esse tipo de mola. Consulte também os estilos de fixação.",
    ],
    highlights: [
      { title: "Um fole", text: "Formato compacto e altura reduzida." },
      { title: "Atuação e isolamento", text: "Funciona como atuador ou como isolador de vibração." },
    ],
    pdfs: [
      {
        name: "Dados técnicos — Convolução simples",
        href: "/downloads/molas-pneumaticas-convolucao-simples.pdf",
        note: "PDF com os modelos e os dados técnicos desse tipo de mola.",
      },
    ],
  },

  "lobulo-rodante": {
    intro: [
      "As molas pneumáticas de lóbulo rodante são usadas em espaços extremamente restritos.",
      "Como ligação elástica entre a estrutura fixa e a móvel, os foles de ar afastam a estrutura da base e reduzem a transmissão de vibrações.",
    ],
    highlights: [
      { title: "Espaços restritos", text: "Indicada para locais com muito pouco espaço." },
      { title: "Ligação elástica", text: "Une a estrutura fixa e a móvel." },
      { title: "Menos vibração", text: "Reduz a transmissão de vibrações para a base." },
    ],
    pdfs: [
      {
        name: "Dados técnicos — Lóbulo rodante",
        href: "/downloads/molas-pneumaticas-lobulo-rodante.pdf",
        note: "PDF com os modelos e os dados técnicos desse tipo de mola.",
      },
    ],
  },

  deslizante: {
    intro: [
      "A mola pneumática do tipo deslizante é uma das opções de formato da linha, para aplicações de atuação e de isolamento de vibração.",
      "No PDF, em dados técnicos, estão os modelos mais indicados para esse tipo de mola. Consulte também os estilos de fixação.",
    ],
    pdfs: [
      {
        name: "Dados técnicos — Tipo deslizante",
        href: "/downloads/molas-pneumaticas-deslizante.pdf",
        note: "PDF com os modelos e os dados técnicos desse tipo de mola.",
      },
    ],
  },
};
