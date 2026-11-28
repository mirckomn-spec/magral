import type { ModelDetails } from "./categories";

const mglPdf = {
  name: "Catálogo — bancada de teste de válvulas MGL-109 (até 400 bar)",
  href: "/downloads/custom-bancada-mgl109.pdf",
  note: "PDF em português: tecnologia e confiabilidade, versatilidade, desempenho e produtividade da bancada.",
};

/** Conteúdo das páginas de modelo da categoria "Equipamentos customizados e peças especiais". */
export const customEquipmentModelDetails: Record<string, ModelDetails> = {
  "testes-risers": {
    intro: [
      "O riser é um tubo que liga uma estrutura de produção offshore flutuante, ou uma plataforma de perfuração, a um sistema submarino. Ele serve à perfuração, produção, injeção e exportação, ou à perfuração, completação e workover.",
      "O riser tem papel fundamental no sistema de exploração e produção de óleo e gás, e precisa garantir integridade, confiabilidade e segurança em suas diferentes aplicações. Entre os requisitos que garantem essa confiabilidade está a estanqueidade: o riser deve ser estanque para o transporte de fluidos, resistir a todos os esforços cíclicos, ter longa durabilidade e ser compatível com o fluido, com o ambiente e com os requisitos de controle de corrosão.",
      "Os risers são classificados pela função (produção, injeção ou exportação) e divididos em dois tipos básicos: rígidos ou flexíveis.",
      "A MAGRAL Hidráulica e Pneumática, com sua divisão Fluid Control®, é especialista em soluções de controle de fluidos para o setor de óleo e gás. Os equipamentos projetados e fabricados pela MAGRAL para testes e ensaios em risers atendem às normas técnicas mais rigorosas e às especificações do cliente.",
      "Esses testes são vitais para garantir a funcionalidade do riser e certificar que a estrutura esteja apta a operar na extração de petróleo em águas profundas. Eles são obrigatórios tanto em peças novas quanto na recertificação de unidades já em operação.",
    ],
    keyFacts: [
      { label: "Funções do riser", value: "produção, injeção ou exportação" },
      { label: "Tipos", value: "rígidos ou flexíveis" },
      { label: "Serviços do sistema", value: "flushing, pressurização e vácuo" },
    ],
    pdfs: [
      {
        name: "Catálogo — equipamentos e sistemas para testes em risers",
        href: "/downloads/custom-testes-risers.pdf",
        note: "PDF em português: flushing, pressurização e vácuo.",
      },
    ],
    cta: {
      title: "Precisa de um sistema para testes de risers?",
      text: "Informe o tipo de riser, as pressões de teste e as normas aplicáveis. A equipe técnica desenvolve a solução.",
    },
  },

  "bancada-mgl109": {
    intro: [
      "O mercado global de válvulas industriais cresce rápido e exige tecnologias novas, que atendam aos mais altos requisitos de desempenho e de fabricação, com precisão, alta performance e produtividade.",
      "A MAGRAL, especialista em equipamentos industriais, apresenta a nova linha de bancadas de teste de válvulas industriais. A bancada MGL-109 testa válvulas até 400 bar.",
    ],
    keyFacts: [
      { label: "Pressão de teste", value: "até 400 bar" },
      { label: "Diâmetros de extremidade flangeada", value: "de 2\" a 14\"" },
      { label: "Normas de teste", value: "ISO 5208, ANSI FCI 70.2 (classes II a VI), API RP 576 e API 598" },
    ],
    optionsTitle: "Tecnologia e confiabilidade",
    options: [
      "Equipada com IHM, com programação fácil, tela principal e áreas distintas para planejar os testes",
      "Processamento e armazenamento dos dados de teste em tempo real",
      "Recursos para manutenção corretiva e preventiva (mensagens, alarmes, registro de pressão e outros)",
      "Programas de teste específicos, fáceis de acessar e visualizar",
      "Projeto robusto, com os mais altos critérios de segurança estrutural",
      "Durabilidade em ambientes agressivos às estruturas de aço, como os marinhos",
    ],
    highlights: [
      { title: "Vários tipos de válvula", text: "Gaveta, esfera, globo, retenção, diafragma, segurança e alívio." },
      { title: "Extremidades flangeadas", text: "Diâmetros de 2\" a 14\"." },
      { title: "Ampla faixa de pressões de teste", text: "Conforme as classes de pressão da norma ASME B16.34." },
      { title: "Adaptadores de vedação substituíveis", text: "Para vários tipos de extremidades." },
    ],
    why: {
      title: "Desempenho e produtividade",
      items: [
        "Sistema de controle que reduz a compressão axial aplicada ao corpo da válvula durante a fixação",
        "Sistema de reutilização e tratamento do fluido de teste",
        "Ajuste rápido às dimensões face a face da válvula",
        "Fixação rápida por garras de alta resistência",
        "Vedação eficiente, com melhor distribuição da força de vedação pelo deslocamento sincronizado das pinças de fixação",
        "Operação confortável e rápida da unidade de fixação",
        "Menor tempo de set-up e de preenchimento do corpo da válvula",
        "Emissão de relatório instantâneo com registro gráfico",
      ],
    },
    pdfs: [mglPdf],
    cta: {
      title: "Precisa de uma bancada de teste de válvulas?",
      text: "Informe os tipos e diâmetros das válvulas, a pressão de teste e as normas. A equipe técnica indica a bancada.",
    },
  },

  "easy-pressure": {
    intro: [
      "O Easy Pressure foi desenvolvido para testes hidrostáticos de até 18.000 psi (1.240 bar). É totalmente móvel, fácil de operar e de manter, e também pode ser usado em vários acionamentos hidráulicos.",
      "É composto basicamente por uma bomba hidropneumática modelo L3, da SC Hydraulic, com conjunto de preparação de ar para o acionamento, estrutura tubular, reservatório plástico, manômetro de pressão hidráulica e válvula agulha de alívio.",
      "As bombas hidropneumáticas são sistemas pulsantes e trabalham por multiplicação de força. As bombas L3 podem ser acionadas por ar comprimido ou nitrogênio de até 7 bar (100 psi) ou por alavanca manual, para ajuste fino ou locais sem fonte de ar. A bomba padrão trabalha com fluidos como água, óleo e HW. Outros fluidos, como gasolina, querosene, diesel e skydrol, são fornecidos sob encomenda.",
    ],
    keyFacts: [
      { label: "Pressão de teste", value: "até 18.000 psi (1.240 bar)" },
      { label: "Acionamento", value: "ar comprimido ou nitrogênio até 7 bar (100 psi), ou alavanca manual" },
      { label: "Bomba", value: "hidropneumática SC Hydraulic modelo L3" },
      { label: "Fluidos padrão", value: "água, óleo e HW" },
    ],
    optionsTitle: "Composição",
    options: [
      "Bomba hidropneumática L3",
      "Conjunto de preparação de ar para o acionamento",
      "Estrutura tubular",
      "Reservatório plástico",
      "Manômetro de pressão hidráulica",
      "Válvula agulha de alívio",
    ],
    pdfs: [
      {
        name: "Catálogo — Easy Pressure, unidade móvel para teste hidrostático",
        href: "/downloads/custom-easy-pressure.pdf",
        note: "PDF em português, com a tabela de relações da bomba e as pressões máximas.",
      },
    ],
    cta: {
      title: "Precisa de uma unidade móvel de teste hidrostático?",
      text: "Informe a pressão de teste, o fluido e o volume a pressurizar. A equipe técnica indica a relação da bomba.",
    },
  },

  "teste-vazao": {
    intro: [
      "Bancada para testes e calibração de medidores de vazão, customizada para instrumentação em geral.",
      "A bancada MAGRAL otimiza os testes e as calibrações de instrumentos, em processos de baixa ou alta produtividade, com menor tempo de set-up e exatidão na repetibilidade. É totalmente automatizada, com acionamento das funções por IHM.",
    ],
    pdfs: [
      {
        name: "Catálogo — bancada para testes e calibração de medidores de vazão",
        href: "/downloads/custom-teste-vazao.pdf",
        note: "PDF em português, com 2 páginas e o detalhamento técnico (instrumentação, segurança, desempenho e tecnologia).",
      },
    ],
    cta: {
      title: "Precisa de uma bancada de teste de vazão?",
      text: "Informe os medidores a testar, as faixas de vazão e o fluido. A equipe técnica desenvolve a bancada.",
    },
  },

  "teste-solo-rocha": {
    intro: [
      "Para atender a uma demanda do setor de construção, a MAGRAL desenvolveu a unidade para ensaio de solo e rocha, com sistema de ruptura hidráulica.",
      "É um sistema muito importante em qualquer obra: o solo é testado mecanicamente antes da construção, o que evita acidentes e traz economia.",
    ],
    optionsTitle: "Sistema automatizado, com",
    options: [
      "Suprimento pneumático integrado",
      "Controles de vazão e de pressão simultâneos",
      "Instrumentação posicionada de forma ergonômica",
      "Registro gráfico dos testes por aquisição de dados",
    ],
    pdfs: [
      {
        name: "Catálogo — unidade de teste de solo e rocha",
        href: "/downloads/custom-teste-solo-rocha.pdf",
        note: "PDF com 2 páginas.",
      },
    ],
    cta: {
      title: "Precisa de uma unidade de teste de solo e rocha?",
      text: "Informe as pressões de ensaio e as normas da obra. A equipe técnica desenvolve a unidade.",
    },
  },

  "test-stand": {
    intro: [
      "Unidades de teste para módulos de controle submarino (SCM, subsea control module).",
    ],
    highlights: [
      { title: "Flexibilidade", text: "Trabalha com vários fluidos hidráulicos à base de água, como HW 443, HW 540 e HW 525, entre outros." },
      { title: "Painel de instrumentos", text: "Em aço inox, com o diagrama hidráulico gravado em baixo relevo." },
      { title: "Fabricado e testado", text: "Com fluidos de classe de limpeza conforme NAS 4059 classe 6 e/ou NAS 1638." },
      { title: "Tubulações e instrumentação", text: "Em aço inox 316." },
    ],
    keyFacts: [{ label: "Pressões de trabalho", value: "até 20.000 psi" }],
    cta: {
      title: "Precisa de uma unidade de teste para SCM?",
      text: "Informe o fluido, a pressão de trabalho e a classe de limpeza exigida. A equipe técnica desenvolve a unidade.",
    },
  },

  "bancada-testes-valvulas": {
    intro: [
      "Tanto os fabricantes de válvulas quanto os usuários finais enfrentam aplicações cada vez mais rigorosas, e isso exige que o produto seja testado para cumprir as exigências de qualidade.",
      "A MAGRAL é especialista em projetar e fabricar bancadas de teste de válvulas, atendendo aos mais variados requisitos do cliente. As fixações na bancada podem ser mecânicas manuais, hidráulicas manuais ou automáticas.",
    ],
    optionsTitle: "Montagem básica da bancada",
    options: [
      "Bomba hidropneumática",
      "Controle de pressão por manômetro",
      "Bancada de fixação da válvula",
      "Painel com instrumentação e válvulas",
      "Proteções mecânicas",
      "IHM (aquisição de dados)",
    ],
    highlights: [
      {
        title: "Testes mais comuns",
        text: "Teste do corpo; teste com a válvula totalmente aberta ou totalmente fechada; teste de contravedação; pressão aplicada dentro do corpo da válvula, com ou sem contravedação.",
      },
      {
        title: "Válvulas comumente testadas",
        text: "Globo, retenção, borboleta, diafragma, válvulas de segurança e alívio (PSV), subsea, válvulas de controle de processo, gaveta, esfera e agulha.",
      },
      { title: "Conexões", text: "Flangeadas, roscadas e soldadas." },
    ],
    why: {
      title: "Alguns testes especiais",
      items: [
        "Testes de ciclagem com atuadores",
        "Testes com requisitos subsea",
        "Pressão de abertura com o sistema \"POP\" de teste",
        "Teste de vazamentos a 90–95% da pressão de abertura",
        "Testes com nitrogênio",
        "Testes de fadiga",
        "Pressão aplicada em cada lado da válvula fechada",
      ],
    },
    pdfs: [mglPdf],
    cta: {
      title: "Precisa de uma bancada para testes de válvulas?",
      text: "Informe os tipos de válvula, as pressões e os testes exigidos. A equipe técnica projeta a bancada.",
    },
  },
};
