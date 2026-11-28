import type { ModelDetails, ModelPdf } from "./categories";

const pdf = (name: string, file: string, note?: string): ModelPdf => ({
  name,
  href: `/downloads/${file}`,
  note,
});

const pad = (n: number) => String(n).padStart(2, "0");

const standardPdfs: ModelPdf[] = Array.from({ length: 13 }, (_, index) =>
  pdf(
    `Tabela de produtos Lift-O-Mat Linha Padrão — parte ${index + 1} de 13`,
    `gas-lift-o-mat-padrao-${pad(index + 1)}.pdf`,
    "Códigos, cursos, comprimentos e forças disponíveis.",
  ),
);

/** Conteúdo das páginas de linha da categoria "Amortecedor a gás" (exceto os Amortecedores Solares). */
export const gasModelDetails: Record<string, ModelDetails> = {
  fixacoes: {
    intro: [
      "A MAGRAL oferece uma linha completa de fixações metálicas para o seu amortecedor a gás, para conectar as duas extremidades do conjunto à estrutura da sua máquina ou equipamento.",
      "Consulte o catálogo para ver os modelos disponíveis. Se não encontrar a fixação que precisa, envie o desenho ou a especificação e nossa equipe técnica indica a melhor solução.",
    ],
    pdfs: [pdf("Catálogo — Fixações para amortecedores a gás", "gas-fixacoes.pdf", "PDF com a linha de fixações metálicas.")],
    cta: {
      title: "Precisa de uma fixação para o seu amortecedor a gás?",
      text: "Informe o modelo do amortecedor e o tipo de montagem. A equipe técnica indica a fixação adequada.",
    },
  },

  "bloc-o-lift": {
    intro: [
      "Esse tipo de amortecedor a gás tem sistema de travamento rígido ou elástico, que permite regular e manter a posição desejada.",
      "Abas, braços e tampas podem ser pesados e difíceis de operar manualmente, e cadeiras e mesas precisam se adaptar à altura de cada usuário por razões ergonômicas. Nesses casos, os amortecedores a gás com travamento oferecem a compensação de peso ideal e movimentos suaves na abertura, no fechamento e no posicionamento.",
      "A linha BLOC-O-LIFT também está disponível com travamento variável, rígido ou elástico, no sentido de tração ou de compressão, conforme a configuração desejada.",
      "Como funciona: um sistema interno especial de pistão e válvula separa as duas câmaras de pressão e permite o travamento variável, sem esforço. Quando a válvula é acionada pelo lado de fora e a troca entre as câmaras é interrompida, o amortecedor trava e mantém até cargas pesadas, com segurança, na posição escolhida. Com a válvula aberta, a curva característica linear do amortecedor dá um aumento uniforme de força em todo o curso.",
    ],
    highlights: [
      { title: "Travamento rígido ou elástico", text: "Posicionamento variável, na extensão ou na compressão." },
      { title: "Compensação de peso", text: "Levantar, baixar, abrir e fechar com menos esforço." },
      { title: "Livre de manutenção", text: "Longa vida útil, mesmo com cargas elevadas." },
      { title: "Projeto compacto", text: "Cabe nos menores espaços de instalação." },
    ],
    keyFacts: [
      { label: "Travamento", value: "rígido ou elástico, em tração ou compressão" },
      { label: "Curva característica", value: "linear, progressiva ou regressiva" },
      { label: "Normas de qualidade", value: "DIN EN ISO 9001 e ISO/TS 16949" },
    ],
    optionsTitle: "Vantagens na utilização",
    options: [
      "Posicionamento variável, com bloqueio elástico ou rígido",
      "Travamento na posição estendida ou comprimida",
      "Instalação em qualquer orientação ou específica, conforme o tipo",
      "Curva de força plana: pouco aumento de força, mesmo com forças altas ou cursos longos",
      "Acionamento mecânico, inclusive com curso de acionamento extra pequeno para facilitar a operação",
      "Ampla seleção de tamanhos, forças e conexões de extremidade",
      "Produtos de alta qualidade, fabricados conforme DIN EN ISO 9001 e ISO/TS 16949",
    ],
    pdfs: [pdf("Catálogo técnico — Bloc-O-Lift", "gas-bloc-o-lift.pdf", "PDF com modelos, forças, curvas e dimensões.")],
    cta: {
      title: "Precisa de um amortecedor a gás com travamento?",
      text: "Informe o peso, o curso e o tipo de travamento desejado. A equipe técnica indica o modelo Bloc-O-Lift adequado.",
    },
  },

  "lift-o-mat-inox": {
    intro: [
      "A linha inox reúne modelos totalmente feitos em aço inoxidável, com as mesmas características da linha montada.",
      "É a escolha para ambientes úmidos, de lavagem ou corrosivos, em que o amortecedor a gás padrão não duraria. Consulte os catálogos e a nossa equipe técnica para definir curso, força e fixação.",
    ],
    highlights: [
      { title: "Totalmente em aço inox", text: "Resistência à corrosão em todo o conjunto." },
      { title: "Mesmas características da linha montada", text: "Você escolhe curso, força e tipo de fixação." },
    ],
    pdfs: [
      pdf("Catálogo Lift-O-Mat Linha Inox — parte 1", "gas-lift-o-mat-inox-1.pdf"),
      pdf("Catálogo Lift-O-Mat Linha Inox — parte 2", "gas-lift-o-mat-inox-2.pdf"),
    ],
    cta: {
      title: "Precisa de um amortecedor a gás em aço inox?",
      text: "Informe o ambiente de uso, o curso e a força. A equipe técnica indica o modelo da linha inox.",
    },
  },

  "lift-o-mat-montada": {
    intro: [
      "A linha montada tem as mesmas características da linha padrão, com a vantagem de permitir montar a peça sob medida: você escolhe o curso, a força e o tipo de fixação de acordo com as tabelas.",
      "Os programas modulares são organizados por diâmetro de haste e de tubo, em milímetros: 8/19, 10/22 e 14/28. Em cada um, a combinação de fixações nas duas pontas e a força de preenchimento são definidas no código de pedido.",
    ],
    highlights: [
      { title: "Montagem sob medida", text: "Escolha curso, força e fixação conforme as tabelas." },
      { title: "Três programas modulares", text: "8/19, 10/22 e 14/28 (haste/tubo, em mm)." },
      { title: "Código de pedido simples", text: "Combine fixações, curso e força em um único código." },
    ],
    keyFacts: [
      { label: "Programas modulares", value: "8/19, 10/22 e 14/28 (haste/tubo, em mm)" },
      { label: "Escolha do cliente", value: "curso, força e tipo de fixação" },
    ],
    pdfs: [
      pdf("Programa modular Lift-O-Mat 8/19", "gas-lift-o-mat-montada-8-19.pdf"),
      pdf("Programa modular Lift-O-Mat 10/22", "gas-lift-o-mat-montada-10-22.pdf"),
      pdf("Programa modular Lift-O-Mat 14/28", "gas-lift-o-mat-montada-14-28.pdf"),
    ],
    cta: {
      title: "Precisa montar um amortecedor a gás sob medida?",
      text: "Envie o curso, a força e o tipo de fixação desejados, ou o desenho da aplicação. A equipe técnica monta o código de pedido.",
    },
  },

  "lift-o-mat-padrao": {
    intro: [
      "Amortecedores a gás para levantar, baixar, mover e ajustar. Distribuídos no Brasil pela MAGRAL, os amortecedores a gás da linha LIFT-O-MAT são usados sempre que é preciso elevar ou baixar cargas de forma controlada. Eles dão uma ajuda de força e garantem a compensação ideal do peso. Abrir e fechar portas e tampas fica fácil, e o amortecimento torna o movimento seguro e confortável.",
      "Funcionamento: o LIFT-O-MAT é um elemento de ajuste hidropneumático, composto por um tubo de pressão, uma haste com êmbolo e uma fixação adequada em cada ponta. Ele é preenchido com nitrogênio que, sob pressão constante, atua em seções de êmbolo de tamanhos diferentes e gera uma força no sentido da extensão. Essa força pode ser definida com precisão pela pressão de enchimento.",
      "Em comparação com molas mecânicas, o amortecedor a gás tem curva de velocidade definida e excelente amortecimento, o que facilita o manuseio até de tampas e portas pesadas. Montagem simples, dimensões compactas, curva de força plana e grande variedade de forças e fixações completam o conjunto.",
      "Se você procura uma solução prática com amortecedor a gás, podemos indicar o produto certo entre as nossas linhas ou desenvolver uma solução para a sua aplicação. Os produtos atendem aos requisitos mais exigentes, com histórico comprovado em indústria automotiva, mobiliário, fabricação de máquinas e veículos e aplicações de lazer.",
    ],
    highlights: [
      { title: "Ampla seleção", text: "Muitos tamanhos, variantes de força e fixações de extremidade." },
      { title: "Projeto compacto", text: "Ocupa pouco espaço." },
      { title: "Montagem rápida e fácil", text: "Instalação simples, sem ajustes complexos." },
      { title: "Curva de força plana", text: "Pouco aumento de força, mesmo com forças altas ou cursos longos." },
      { title: "Curvas sob medida", text: "Característica linear, progressiva ou degressiva." },
      { title: "Funções adicionais", text: "Travamento variável, trava de fim de curso, interruptores elétricos e função de parada." },
    ],
    optionsTitle: "Vantagens dos amortecedores LIFT-O-MAT",
    options: [
      "Ampla seleção de tamanhos, variantes de força e fixações",
      "Projeto compacto, com pouco espaço necessário",
      "Montagem rápida e fácil",
      "Curva característica plana: baixo aumento de força, mesmo com forças altas ou cursos longos",
      "Curva característica linear, progressiva ou degressiva",
      "Mecanismo de travamento variável (conforme o produto)",
      "Trava nas posições finais, estendida e comprimida",
      "Funções adicionais, como interruptores elétricos e função de parada, podem ser integradas",
    ],
    pdfs: standardPdfs,
    cta: {
      title: "Precisa especificar um amortecedor a gás LIFT-O-MAT?",
      text: "Informe o código original ou os dados da aplicação (peso, ângulos e dimensões). A equipe técnica calcula a força correta.",
    },
  },

  "stab-o-mat": {
    intro: [
      "Os modelos das linhas STAB-O-MAT e STAB-O-BLOC são amortecedores a gás com sistema de trava, desenvolvidos especialmente para ajuste de altura uniforme e confortável de cadeiras, bancos e assentos em geral.",
      "Consulte o catálogo para ver os modelos, as forças e as dimensões disponíveis, e fale com a equipe técnica para definir o conjunto ideal para o seu produto.",
    ],
    highlights: [
      { title: "Ajuste de altura confortável", text: "Regulagem uniforme e suave." },
      { title: "Sistema de trava", text: "Mantém a altura escolhida pelo usuário." },
      { title: "Para cadeiras e bancos", text: "Desenvolvido especialmente para assentos." },
    ],
    pdfs: [pdf("Catálogo técnico — Stab-O-Mat / Estab-O-Bloc", "gas-stab-o-mat.pdf", "PDF com modelos, forças e dimensões.")],
    cta: {
      title: "Precisa de amortecedores para cadeiras e bancos?",
      text: "Informe o peso do assento, o curso e o tipo de fixação. A equipe técnica indica o modelo adequado.",
    },
  },
};
