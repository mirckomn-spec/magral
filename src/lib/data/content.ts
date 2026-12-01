import type { ContentItem, EngineeringService } from "../types";

export const contents: ContentItem[] = [
  {
    slug: "7-causas-de-vibracao-em-maquinas",
    category: "artigos",
    title: "7 causas de vibração em máquinas industriais",
    excerpt: "Um olhar técnico sobre origens frequentes de vibração e o que investigar antes de substituir componentes.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    date: "12 mar 2026",
    body: [
      "Vibração raramente tem uma única causa. O ponto de medição, a frequência dominante e o regime de carga revelam se o problema está no rotativo, na base ou na transmissão.",
      "As origens mais frequentes são desbalanceamento do rotor, desalinhamento de acoplamento, folga mecânica, ressonância da base, fundação pouco rígida, mancal desgastado e pulsação vinda do fluido ou da tubulação. Cada uma aparece de um jeito diferente no espectro e no toque da máquina.",
      "Antes de especificar um isolador ou amortecedor, vale registrar onde a vibração é sentida, em que rotação ela cresce e se muda com a carga. Isolar uma máquina desbalanceada só esconde o defeito e transfere esforço para a estrutura.",
      "Com o diagnóstico correto, o componente deixa de ser um paliativo e passa a integrar a solução: corrigir a origem quando ela é mecânica e isolar apenas a vibração que a estrutura não deve receber.",
    ],
    relatedSolutions: ["reduzir-vibracao"],
  },
  {
    slug: "guia-dimensionamento-amortecedores",
    category: "guias",
    title: "Guia prático: dados mínimos para dimensionar amortecedores",
    excerpt: "Massa, velocidade, ciclos e temperatura: o que a engenharia precisa para uma especificação segura.",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80",
    date: "02 fev 2026",
    body: [
      "O dimensionamento começa pela energia a ser absorvida e pela frequência de operação. Sem esses dados, qualquer catálogo vira tentativa e erro.",
      "Este guia lista as informações que aceleram o atendimento técnico da MAGRAL e reduzem retrabalho em campo. Não é preciso ter o desenho fechado: uma estimativa confiável já permite apontar a família certa do amortecedor.",
      "Informe a massa que se move, a velocidade no instante do impacto e o curso disponível para a parada. Com esses três dados dá para calcular a energia e ver se o modelo cabe no espaço da máquina.",
      "Depois vêm os ciclos por hora, as horas de trabalho por dia e a temperatura do ambiente. Um amortecedor que aguenta o choque pode falhar cedo se o ritmo de operação esquenta o fluido além do previsto.",
      "Feche com a posição de montagem, o que está sendo protegido e se já existe um modelo instalado. Foto da aplicação e da plaqueta, quando houver, evitam ida e volta antes da cotação.",
    ],
    relatedSolutions: ["reduzir-impacto-e-choques", "controlar-movimentos"],
  },
  {
    slug: "case-reducao-vibracao-offshore",
    category: "cases",
    title: "Case: redução de vibração em skid offshore",
    excerpt: "Como o isolamento correto reduziu transmissão estrutural e melhorou a estabilidade de instrumentos.",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    date: "18 jan 2026",
    body: [
      "Um skid de processo apresentava vibração acima do limite aceitável para a instrumentação. Os transmissores oscilavam e a equipe de bordo tratava o sintoma como falha de instrumento, não de estrutura.",
      "A análise cruzou a frequência natural da base com o regime das bombas. Parte da vibração nascia no rotativo e parte era amplificada pela rigidez do skid, então trocar o instrumento não resolveria a leitura.",
      "A solução foi selecionar isoladores para a carga real e para a faixa de rotação, e não para um valor genérico de catálogo. O apoio precisava cortar a transmissão para o painel sem deixar o conjunto instável no mar.",
      "Depois da instalação, a leitura foi conferida com o skid em operação. A instrumentação estabilizou e a intervenção ficou restrita aos pontos que realmente transmitiam vibração.",
    ],
    relatedSolutions: ["reduzir-vibracao"],
  },
  {
    slug: "video-inspecao-amortecedores",
    category: "videos",
    title: "Vídeo: o que observar na inspeção de amortecedores",
    excerpt: "Pontos de verificação visual e operacional para equipes de manutenção.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    date: "09 dez 2025",
    body: [
      "Vazamentos, deformação de haste, ruído irregular e perda de curso são sinais de que o amortecedor precisa de avaliação técnica. Nenhum desses sinais, sozinho, diz se o caminho é ajuste, reparo ou troca.",
      "Na inspeção visual, observe vazamento na haste ou no corpo, corrosão, batida no batente e se a fixação ainda está firme. Uma folga no suporte imita defeito do amortecedor e leva à troca da peça errada.",
      "Em operação, acompanhe se o curso é completo, se o retorno é uniforme e se o ruído muda no fim do movimento. Perda de amortecimento costuma aparecer primeiro no fim do curso, quando a máquina mais precisa da parada controlada.",
      "Anote ciclos por hora, temperatura, posição de montagem e o código da plaqueta. Com esse registro, a equipe técnica da MAGRAL compara o sintoma com a aplicação e indica o próximo passo sem desmontar às cegas.",
    ],
  },
  {
    slug: "faq-quando-trocar-um-amortecedor",
    category: "faq",
    title: "FAQ: quando trocar um amortecedor hidráulico?",
    excerpt: "Critérios práticos para decidir entre ajuste, reparo e substituição.",
    image:
      "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1200&q=80",
    date: "21 nov 2025",
    body: [
      "A troca deve considerar perda de desempenho, vazamento, histórico de impacto e criticidade da aplicação — não apenas a idade do componente. Um amortecedor antigo que ainda segura o curso pode seguir em operação; um recente, numa linha crítica, pode não.",
      "Ajuste faz sentido quando a carga ou a velocidade mudou pouco e o corpo, a haste e a vedação estão íntegros. Reparo entra quando há vazamento, desgaste localizado ou peça de reposição disponível para devolver a força original.",
      "A substituição é o caminho quando o curso não se completa, a haste está empenada, o modelo não corresponde mais à energia da máquina ou o reparo custaria repetir a falha no próximo ciclo.",
      "Se a aplicação parou de bater do mesmo jeito, revise o dimensionamento antes de comprar o mesmo código. Muitas trocas repetidas nascem de um amortecedor certo para o catálogo e curto para o regime real.",
    ],
    relatedSolutions: ["manutencao-e-reparo"],
  },
  {
    slug: "guia-acumuladores-hidraulicos",
    category: "guias",
    title: "Como especificar acumuladores sem subdimensionar o sistema",
    excerpt: "Pré-carga, volume útil e tipo construtivo fazem diferença na estabilidade de pressão.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
    date: "03 out 2025",
    body: [
      "Acumuladores mal especificados não resolvem pulsação e ainda introduzem instabilidade. O ponto de partida é o perfil de pressão do circuito: mínima, máxima e a pressão em que a bomba ou a válvula mais trabalha.",
      "A pré-carga define quanto do volume realmente entra em jogo. Carga alta demais reduz o volume útil; carga baixa demais deixa o acumulador no fundo e a bexiga, o pistão ou a membrana trabalham fora da faixa.",
      "O tipo construtivo também muda a aplicação. Bexiga responde rápido à pulsação, pistão aceita volumes maiores e ciclos mais severos, e diafragma atende volumes menores. Escolher pelo preço do corpo, sem olhar o fluido e a temperatura, encurta a vida do elemento separador.",
      "Para não subdimensionar, informe o volume que o circuito precisa devolver, o tempo desse evento e a norma ou a folga de segurança exigida pelo cliente. Com isso a MAGRAL fecha capacidade, pré-carga e conexões sem superdimensionar o skid.",
    ],
    relatedSolutions: ["controlar-pressao-e-pulsacao"],
  },
  {
    slug: "case-manutencao-predial-industrial",
    category: "cases",
    title: "Case: manutenção programada em linha crítica",
    excerpt: "Diagnóstico, peças corretas e testes reduziram retrabalho em uma parada planejada.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    date: "14 set 2025",
    body: [
      "Uma linha crítica tinha parada curta e histórico de voltar a falhar dias depois da troca da peça. O tempo de janela não permitia tentar mais de um reparo.",
      "A equipe técnica identificou a causa raiz antes da reposição: o componente em falha era consequência de carga e de montagem, não o único item a substituir. O plano separou o que precisava ser trocado do que precisava ser ajustado.",
      "Na parada, entraram as peças corretas, a montagem foi conferida e o conjunto passou por teste antes de liberar a linha. Isso evitou abrir o equipamento de novo para corrigir um detalhe que já era visível na bancada.",
      "O resultado foi menos tempo de intervenção e desempenho estável depois do retorno. Manutenção programada, nesse caso, foi diagnóstico primeiro e peça depois.",
    ],
    relatedSolutions: ["manutencao-e-reparo"],
  },
];

export const contentCategories = [
  { slug: "artigos" as const, label: "Artigos" },
  { slug: "guias" as const, label: "Guias" },
  { slug: "cases" as const, label: "Cases" },
  { slug: "videos" as const, label: "Vídeos" },
  { slug: "faq" as const, label: "FAQ" },
];

export function getContent(slug: string) {
  return contents.find((item) => item.slug === slug);
}

export const engineeringServices: EngineeringService[] = [
  {
    slug: "dimensionamento",
    title: "Dimensionamento",
    excerpt: "Cálculo da melhor solução para cada aplicação.",
    text: "Analisamos massa, velocidade, pressão, ciclos e ambiente para dimensionar o componente certo — não o mais genérico do catálogo.",
  },
  {
    slug: "especificacao",
    title: "Especificação",
    excerpt: "Definição técnica alinhada ao processo e às normas da aplicação.",
    text: "Transformamos o requisito operacional em especificação clara: materiais, conexões, faixas de trabalho e critérios de aceite.",
  },
  {
    slug: "desenvolvimento",
    title: "Desenvolvimento",
    excerpt: "Projetos especiais quando o padrão de mercado não resolve.",
    text: "Para aplicações atípicas, desenvolvemos ou adaptamos soluções com engenharia, prototipagem e acompanhamento de campo.",
  },
  {
    slug: "testes",
    title: "Testes",
    excerpt: "Validação de desempenho em bancada e em operação.",
    text: "Testes de desempenho, estanqueidade e ciclos críticos ajudam a confirmar que a solução atende o regime real da planta.",
  },
  {
    slug: "suporte-tecnico",
    title: "Suporte técnico",
    excerpt: "Acompanhamento após a especificação e a instalação.",
    text: "A equipe técnica apoia start-up, ajustes e dúvidas de aplicação, reduzindo risco de instalação inadequada.",
  },
  {
    slug: "manutencao",
    title: "Manutenção",
    excerpt: "Diagnóstico, reparo e plano de inspeção.",
    text: "Unimos manutenção e engenharia para tratar causa raiz, com testes e rastreabilidade no retorno do equipamento.",
  },
];

export const maintenanceServices = [
  {
    title: "Diagnóstico técnico",
    text: "Identificação da causa raiz a partir do sintoma, do ciclo e do histórico do equipamento.",
  },
  {
    title: "Manutenção e reparo",
    text: "Intervenção com critério de aplicação, não apenas substituição de peça.",
  },
  {
    title: "Inspeção",
    text: "Verificação periódica de componentes críticos para evitar falha surpresa.",
  },
  {
    title: "Testes",
    text: "Validação de desempenho antes do retorno à operação.",
  },
  {
    title: "Suporte técnico",
    text: "Orientação para equipes de manutenção e engenharia da planta.",
  },
];
