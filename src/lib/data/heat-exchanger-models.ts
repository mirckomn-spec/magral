import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Trocadores de calor". */
export const heatExchangerModelDetails: Record<string, ModelDetails> = {
  lac: {
    intro: [
      "O trocador de calor ar/óleo LAC, com motor CA monofásico ou trifásico, é otimizado para uso no setor industrial.",
      "Com uma ampla gama de acessórios, o resfriador LAC serve para instalação na maioria das aplicações e ambientes.",
    ],
    keyFacts: [
      { label: "Capacidade máxima de refrigeração", value: "300 kW a ETD 40 °C" },
      { label: "Motor", value: "CA, monofásico ou trifásico" },
      { label: "Uso", value: "setor industrial" },
    ],
    pdfs: [
      {
        name: "Catálogo — resfriadores ar/óleo LAC com motor CA",
        href: "/downloads/trocador-calor-lac.pdf",
        note: "PDF em inglês, com 18 páginas.",
      },
    ],
    cta: {
      title: "Precisa de um trocador de calor ar/óleo LAC?",
      text: "Informe a potência a dissipar, o fluido, a vazão e a temperatura de trabalho. A equipe técnica dimensiona o modelo.",
    },
  },

  "lac-m": {
    intro: [
      "O resfriador de óleo a ar LAC-M, com motor CA, foi projetado para resistir a ambientes agressivos, como ambientes marítimos, offshore e costeiros, e ambientes com alto nível de contaminação, como indústrias químicas e refinarias.",
      "Todos os componentes são selecionados com cuidado, para dar desempenho ideal e resistência à corrosão.",
    ],
    keyFacts: [
      { label: "Capacidade máxima de resfriamento", value: "160 kW a ETD 40 °C" },
      { label: "Motor", value: "CA" },
      { label: "Ambientes", value: "marítimo, offshore, costeiro, químico e refinarias" },
    ],
    why: {
      title: "Otimização de temperatura",
      items: [
        "A otimização de temperatura é pré-requisito básico para uma operação econômica. O equilíbrio de temperatura de um sistema hidráulico acontece quando o resfriador consegue dissipar a energia que o sistema recebe e não consome (a energia perdida: Ploss = Pcool = Pin − Pused).",
        "Otimizar significa fazer o equilíbrio acontecer na temperatura ideal de trabalho do sistema, aquela em que a viscosidade do óleo e o teor de ar respeitam os valores recomendados.",
        "A vida útil do sistema hidráulico é prolongada.",
        "A vida útil do óleo é prolongada.",
        "A disponibilidade do sistema hidráulico aumenta, com mais tempo de operação e menos paradas.",
        "Os custos de assistência e reparo diminuem.",
        "O alto nível de eficiência se mantém em operação contínua, porque a eficiência do sistema cai se a temperatura passa da ideal.",
        "Mais resfriamento, pelo dimensionamento ideal, dá um resfriamento eficiente. O dimensionamento correto exige conhecimento e experiência.",
      ],
    },
    pdfs: [
      {
        name: "Catálogo — resfriador de óleo a ar LAC-M",
        href: "/downloads/trocador-calor-lac-m.pdf",
        note: "PDF em inglês, com 8 páginas.",
      },
    ],
    cta: {
      title: "Precisa de um resfriador LAC-M?",
      text: "Informe a potência a dissipar, o ambiente de instalação e a temperatura de trabalho. A equipe técnica dimensiona o modelo.",
    },
  },

  pwo: {
    intro: [
      "O trocador de calor de placas PWO é composto por várias placas finas, levemente separadas, com áreas de superfície muito grandes e passagens para o fluido de transferência de calor. Esse arranjo de placas empilhadas pode ser mais eficaz, num dado espaço, que o trocador de casco e tubos.",
      "Os avanços na tecnologia de vedação e de brasagem tornaram o trocador de placas cada vez mais prático.",
      "Em aplicações HVAC, os trocadores grandes desse tipo são chamados de placas e quadros. Em circuitos abertos, costumam ser do tipo vedado, o que permite desmontagem, limpeza e inspeção periódica. Há muitos tipos de trocadores de placas permanentemente unidas, como as brasadas por imersão e as brasadas a vácuo, que muitas vezes são especificadas para circuitos fechados, como a refrigeração.",
      "Os trocadores de placas também diferem no tipo e na configuração das placas. Algumas são estampadas em \"chevron\" (forma de insígnia) ou em outros padrões, e outras têm aletas ou ranhuras usinadas.",
    ],
    highlights: [
      { title: "Compacto e leve", text: "Alta capacidade de resfriamento para o tamanho." },
      { title: "Placas brasadas a vácuo", text: "As placas são prensadas e brasadas a vácuo no mesmo procedimento automatizado, com controle de qualidade rigoroso." },
      { title: "Escoamento turbulento", text: "O projeto das placas gera alta turbulência, que melhora o resfriamento e reduz o risco de entupimento, o que torna o PWO praticamente livre de manutenção." },
    ],
    pdfs: [
      {
        name: "Catálogo — resfriador água/óleo PWO",
        href: "/downloads/trocador-calor-pwo.pdf",
        note: "PDF em inglês, com 12 páginas.",
      },
    ],
    cta: {
      title: "Precisa de um trocador de calor de placas PWO?",
      text: "Informe a potência a dissipar, os fluidos e as temperaturas de entrada e saída. A equipe técnica dimensiona o modelo.",
    },
  },
};
