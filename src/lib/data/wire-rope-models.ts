import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Isoladores de vibração wire rope". */
export const wireRopeModelDetails: Record<string, ModelDetails> = {
  herm: {
    intro: [
      "Os isoladores HERM (High Energy Rope Mount) são distribuídos com exclusividade no Brasil pela MAGRAL. Eles combinam o tradicional isolador wire rope com um composto elastomérico patenteado aplicado sobre os cabos. Os cabos de aço inox dão a construção robusta, e o elastômero acrescenta amortecimento e rigidez.",
      "O resultado é uma montagem à prova de falhas, com alta rigidez e grande capacidade de absorção de energia. O desempenho é facilmente ajustado pelo diâmetro do fio, pelo tamanho e pelo número de laços e pelas propriedades do elastômero.",
      "O HERM se destaca em aplicações de “deck suave”, de baixa frequência natural (12 a 16 Hz), reduzindo a aceleração transmitida para menos de 15 G. Por ser selado, também permite lavagem NBC com facilidade. Como o tamanho de montagem é praticamente igual ao dos isoladores wire rope padrão usados a bordo, a troca em equipamentos existentes é simples e imediata.",
    ],
    highlights: [
      { title: "Perfil mais baixo", text: "Solução para deck de 14 Hz com altura reduzida." },
      { title: "Várias combinações de materiais", text: "Opções para atender a diferentes exigências." },
      { title: "Montagem idêntica", text: "Mesma fixação dos isoladores wire rope tradicionais." },
      { title: "Fácil de “sintonizar”", text: "Cobre uma ampla faixa de frequências naturais." },
      { title: "Maior capacidade de carga", text: "Suporta mais carga com menos pontos de fixação." },
    ],
    keyFacts: [
      { label: "Elastômero", value: "composto próprio patenteado" },
      { label: "Cabo", value: "aço inoxidável 302/304" },
      { label: "Barras de fixação", value: "alumínio 6061-T6, com conversão química (MIL-C-5541) ou anodizado (MIL-A-8625)" },
      { label: "Amortecimento típico", value: "15% a 25%, conforme o tamanho e o nível de entrada" },
      { label: "Comportamento", value: "rigidez não linear e isolamento em vários eixos" },
      { label: "Série", value: "HR (do HR6 ao HR40)" },
    ],
    optionsTitle: "Benefícios",
    options: [
      "Retrofit fácil em equipamentos em campo",
      "Menos montagens para suportar uma determinada carga",
      "Área ocupada menor do que a de outras montagens",
      "Compatível com os requisitos de lavagem NBC",
      "Melhor atenuação de ruído em comparação com isoladores wire rope padrão",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — HERM (série HR)",
        href: "/downloads/wire-rope-herm.pdf",
        note: "PDF em inglês com visão geral, planilha de dimensionamento e dados técnicos da série HR.",
      },
    ],
    cta: {
      title: "Precisa de um isolador HERM?",
      text: "Informe a carga suportada, o número de apoios, a frequência de excitação e o nível de choque. A equipe técnica indica o modelo.",
    },
  },

  wear: {
    intro: [
      "O WEAR™ (Wire Energy Absorbing Rope) é uma peça única montada com cabos wire rope, criada para proteger estruturas que sofrem vibração, isolando-as de cargas dinâmicas e sísmicas. Essa nova geração de amortecedores tem construção simples: não usa óleo, vedações nem peças móveis complexas.",
      "A tecnologia é usada pelas forças armadas americanas há 25 anos, o que garante controle de qualidade conforme normas militares e governamentais. Na inspeção visual, é fácil detectar qualquer falha ou fadiga.",
      "O WEAR™ é fornecido em vários tamanhos e com diversos acessórios de fixação, e atende às normas ISO 9001, Mil-Q, Mil-I, B31.1 e ASME Section III, subseção NF.",
    ],
    highlights: [
      { title: "Sem manutenção", text: "Sem óleo, vedações ou partes móveis complexas." },
      { title: "Inspeção visual", text: "Falhas e fadiga são fáceis de detectar." },
      { title: "Alta resistência à fadiga", text: "Longa vida útil em ciclos repetidos." },
      { title: "Estável no ambiente", text: "Resistente à corrosão e a amplas variações de temperatura." },
    ],
    keyFacts: [
      { label: "Temperatura normal", value: "-40 °C a 100 °C (-40 °F a 200 °F)" },
      { label: "Temperatura em falha", value: "-40 °C a 175 °C (-40 °F a 350 °F)" },
      { label: "Umidade", value: "100% UR" },
      { label: "Radiação", value: "1 × 10⁹ RAD" },
      { label: "Pressão", value: "-14,7 psi a 100 psi (0 a 7 atm)" },
    ],
    optionsTitle: "Aplicações típicas",
    options: [
      "Contenção de tubulações",
      "Transientes hidráulicos",
      "Usinas de geração de energia",
      "Plantas químicas",
      "Restrições sísmicas",
      "Vibração em regime permanente",
      "Usinas nucleares",
      "Refinarias",
      "Vibração estrutural",
      "Carga de vento",
      "Indústrias de celulose e papel",
    ],
    why: {
      title: "Benefícios do WEAR™",
      items: [
        "Repetibilidade",
        "Estabilidade ambiental",
        "Baixa carga estrutural",
        "Dissipação de energia",
        "Ampla faixa de temperatura de operação",
        "Tecnologia comprovada",
        "Construção simples",
        "Resistente à corrosão",
        "Alta resistência à fadiga cíclica",
        "Sem necessidade de manutenção",
      ],
    },
    pdfs: [
      {
        name: "Catálogo técnico — WEAR™ (contenção de tubulações)",
        href: "/downloads/wire-rope-wear.pdf",
        note: "PDF em inglês com dados técnicos, opções de conexão e dimensões.",
      },
    ],
    cta: {
      title: "Precisa de um WEAR™ para sua tubulação?",
      text: "Há várias conexões de extremidade para equipamentos existentes, como Bergen-Paterson, Basic Engineers, PSA e Grinnell. Fale com a equipe técnica para dimensionar.",
    },
  },

  "compact-wire-rope": {
    intro: [
      "A linha Compact Wire Rope, distribuída com exclusividade no Brasil pela MAGRAL, oferece grande desempenho na absorção de choques e vibrações em equipamentos que exigem montagens pequenas.",
      "O design compacto é menor do que o da maioria dos modelos de cabo de aço e absorve choque e vibração mesmo quando o espaço disponível e a oscilação são um problema. Por serem de metal, entregam o melhor isolamento multieixo em um pacote pequeno.",
      "Confiáveis em ambientes agressivos, os isoladores em miniatura quase não precisam de manutenção e resistem muito bem a óleo, ozônio, abrasivos e produtos químicos. Seu uso pode reduzir falhas prematuras de equipamentos e paradas de máquina que custam caro. Em situações especiais, é possível desenvolver um isolador sob medida.",
    ],
    highlights: [
      { title: "Instalação fácil", text: "Fixação em um único ponto, em praticamente qualquer aplicação." },
      { title: "Capacidade de carga estática", text: "Suporta o peso do equipamento isolado." },
      { title: "Custo-benefício e durabilidade", text: "Solução durável e econômica." },
      { title: "Metal para ambientes agressivos", text: "Design que resiste a condições severas." },
      { title: "Ideal para equipamentos sensíveis", text: "Isola componentes individuais do sistema." },
      { title: "Faixa de temperatura ampla", text: "De -100 °C a 260 °C." },
    ],
    keyFacts: [
      { label: "Temperatura de operação", value: "-100 °C a 260 °C" },
      { label: "Série", value: "CR" },
      { label: "Construção", value: "cabo de aço inox e barras de alumínio (compatíveis com RoHS)" },
    ],
    optionsTitle: "Aplicações típicas",
    options: [
      "Unidades de disco",
      "Equipamentos médicos",
      "Eletrônica móvel sensível",
      "Gabinetes eletrônicos",
      "Bombas e motores pequenos",
      "Transporte de itens sensíveis",
      "Equipamentos de áudio e vídeo",
      "Câmeras de segurança",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Compact Wire Rope (série CR)",
        href: "/downloads/wire-rope-compact.pdf",
        note: "PDF em inglês com visão geral, planilha de dimensionamento e dados técnicos da série CR.",
      },
    ],
    cta: {
      title: "Precisa isolar um equipamento sensível?",
      text: "Informe o peso, a frequência de vibração e o espaço disponível. A equipe técnica indica o isolador compacto ideal.",
    },
  },

  "wire-rope": {
    intro: [
      "Os isoladores Wire Rope reduzem os efeitos prejudiciais de choques e vibrações. Cada peça é formada por um cabo de aço inox trançado, passado por barras de retenção de liga de alumínio e prensado para garantir isolamento eficaz.",
      "Por serem feitos totalmente de metal resistente à corrosão, têm alta performance e estabilidade no ambiente, sem sofrer efeito de temperaturas extremas, produtos químicos, óleos, ozônio e abrasivos.",
      "Com sistema de prensagem patenteado, grande variedade de tamanhos e opções versáteis de montagem, esses isoladores helicoidais atendem às exigências da indústria em geral e do setor de defesa, nos padrões MIL-STD-810, MIL-STD-167, MIL-S-901, MIL-E-5400, STANAG-042, BV43-44 e DEF-STAN 0755.",
    ],
    highlights: [
      { title: "Carga estática de até 2.400 kg", text: "Capacidade para aplicações pesadas." },
      { title: "Compressão/rolagem de 45°", text: "Opera na posição de compressão e rolagem a 45 graus." },
      { title: "Rolagem e cisalhamento fixos", text: "Também funciona nas orientações de rolagem fixa e cisalhamento fixo." },
      { title: "Compatível com RoHS", text: "Cabo de aço inox e barras de alumínio dentro da norma." },
    ],
    keyFacts: [
      { label: "Carga estática", value: "até 2.400 kg" },
      { label: "Cabo", value: "aço inoxidável" },
      { label: "Barras de retenção", value: "liga de alumínio" },
      { label: "Normas atendidas", value: "MIL-STD-810, MIL-STD-167, MIL-S-901, MIL-E-5400, STANAG-042, BV43-44, DEF-STAN 0755" },
    ],
    optionsTitle: "Aplicações típicas",
    options: [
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
    pdfs: [
      {
        name: "Catálogo técnico — Wire Rope (série WR)",
        href: "/downloads/wire-rope-isoladores.pdf",
        note: "PDF em inglês com visão geral, planilha de dimensionamento e dados técnicos da série WR.",
      },
    ],
    cta: {
      title: "Precisa dimensionar um isolador wire rope?",
      text: "Informe a carga, o número de apoios, a frequência de excitação e o nível de choque. A equipe técnica indica o modelo.",
    },
  },
};
