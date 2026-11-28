import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Aplicações militares". */
export const militaryModelDetails: Record<string, ModelDetails> = {
  "solucoes-embarcadas": {
    intro: [
      "Isolação de choques e controle de vibrações embarcadas. Distribuídas com exclusividade no Brasil pela MAGRAL, as nossas linhas de produtos oferecem aos clientes militares soluções exclusivas para isolar choque e vibração a bordo.",
      "Com amplo conhecimento de engenharia e experiência na solução de problemas críticos de choque e vibração em aplicações embarcadas, entregamos análises, produtos, serviços e suporte de alto nível. A abordagem de equipe e de parceria com as necessidades do cliente é o que nos diferencia da concorrência.",
    ],
    highlights: [
      {
        title: "HERM (High Energy Rope Mounts)",
        text: "Isolador wire rope de aço inox envolto em elastômero patenteado, que combina amortecimento por atrito (Coulomb) com as propriedades viscoelásticas do elastômero. Criado para isolar gabinetes da Marinha e sistemas de convés, serve para isolamento multieixo de eletrônicos, sistemas de armas, sistemas de lançamento vertical e transporte de mísseis.",
      },
      {
        title: "Isoladores de deslizamento elastoméricos",
        text: "Dão a rigidez, o amortecimento e a deflexão necessários para estabilizar e reduzir o choque. O elemento inclinado controla a tensão do elastômero nas grandes deflexões e mantém a estabilidade fora do eixo. Usam elementos elastoméricos vulcanizados e ligados a um trilho superior e a um canal inferior.",
      },
      {
        title: "Isoladores wire rope",
        text: "Cabos de aço inox passados por barras de alumínio, com isolamento eficaz de choque e vibração por amortecimento Coulomb. A construção toda em metal resiste a temperaturas extremas, produtos químicos, óleos e abrasivos.",
      },
      {
        title: "Isolador hidráulico e elastomérico",
        text: "Amortecedor hidráulico combinado com elastômero moldado com calços, que protege contra choques nas direções vertical e lateral. Os pulsos de choque movem a unidade, que absorve a energia e limita a aceleração no sistema. Protege sistemas de armas de curto alcance, de defesa antimísseis e de proteção contra laser.",
      },
      {
        title: "SIDAS (Shock Isolator, Double Acting Spring)",
        text: "Combina uma mola mecânica pré-carregada com um amortecedor hidráulico de baixa pressão, para dar pré-carga estática e forças de amortecimento dinâmicas a equipamentos eletrônicos sensíveis. Alcança coeficientes de amortecimento menores que 1. Foi projetado e testado para passar nos requisitos de choque MIL-S-901E.",
      },
      {
        title: "DAMSI (Double Acting Mechanical Shock Isolator)",
        text: "Projeto patenteado de mola de atrito mecânica, não hidráulica, que absorve a energia do choque. Usa elementos de mola de atrito lubrificados e pré-comprimidos, com pré-carga do sistema e vida útil de 30 anos. É aprovado pela Marinha para proteção contra choque de um sistema de lançamento vertical, em substituição a molas líquidas de alta pressão.",
      },
    ],
    keyFacts: [
      { label: "Choque a bordo", value: "MIL-S-901E (entradas leves, médias e pesadas)" },
      { label: "Vibração", value: "MIL-STD-167" },
      { label: "Teste ambiental", value: "MIL-STD-810G" },
      { label: "Experiência", value: "quase 60 anos em isolamento de choque e vibração militar" },
    ],
    optionsTitle: "Produtos e aplicações para embarcações",
    options: [
      "Isolamento eletrônico: cabos de aço, elastômeros e amortecedores hidráulicos",
      "Absorção de energia de armamentos: gestão de recuo e absorção de choque",
      "Patins de estabilização",
      "Isoladores mecânicos",
    ],
    why: {
      title: "Capacidade de engenharia",
      items: [
        "Quase 60 anos de experiência no projeto e na fabricação de isoladores de choque e vibração para uso militar",
        "Vários produtos atendem aos padrões Mil Std 901, Mil Std 167 e Mil Std 810G",
        "Análise dinâmica de sistemas não lineares de 6 graus de liberdade, em conjunto com análises FEA de peças, montagens e sistemas 3D complexos",
        "Programas analíticos próprios, com equações em MatLab e Mathcad para prever o desempenho não linear dos produtos",
      ],
    },
    pdfs: [
      {
        name: "Catálogo técnico — Soluções para aplicações embarcadas",
        href: "/downloads/aplicacoes-militares-solucoes-embarcadas.pdf",
        note: "PDF em português, com 6 páginas, sobre os produtos de isolamento de choque e vibração a bordo.",
      },
    ],
    cta: {
      title: "Precisa de isolamento de choque e vibração a bordo?",
      text: "Informe o equipamento, o peso, o nível de choque e a norma exigida. A equipe técnica faz a análise e indica a solução.",
    },
  },
};
