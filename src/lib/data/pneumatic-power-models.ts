import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Unidade de potência pneumática". */
export const pneumaticPowerModelDetails: Record<string, ModelDetails> = {
  "pressurizacao-nitrogenio": {
    intro: [
      "Unidade automática de pressurização de nitrogênio, de até 20.000 psi.",
      "Projetada e fabricada com exclusividade pela MAGRAL, a unidade faz testes de pressurização com gás (nitrogênio) de até 20.000 psi, por meio de um booster de alta pressão da SC Hydraulic. O controle e o monitoramento do sistema são feitos por um PLC, e os comandos, a partir de uma IHM.",
      "O sistema monitora a operação pela IHM e fornece os dados dos testes para coleta em pen drive e para impressão de gráfico e de planilha com os valores testados. Os dados também podem ser coletados por um Field Logger.",
      "Permite testar de 1 a 12 corpos de prova ao mesmo tempo: basta o operador habilitar, pela IHM, as saídas que quer usar. Assim, só as válvulas de bloqueio atuadas das saídas habilitadas se abrem para pressurização. O equipamento tem válvula de segurança, que protege o equipamento e o operador.",
    ],
    keyFacts: [
      { label: "Pressão de teste", value: "até 20.000 psi (nitrogênio)" },
      { label: "Saídas de pressão (equipamento da imagem)", value: "12" },
      { label: "Corpos de prova simultâneos", value: "de 1 a 12" },
      { label: "Controle", value: "PLC, com comandos por IHM" },
      { label: "Coleta de dados", value: "pen drive, impressão de gráfico e planilha, Field Logger" },
    ],
    optionsTitle: "Cada saída de pressão tem",
    options: [
      "Válvula esfera atuada, que bloqueia a linha de saída automaticamente ao atingir a pressão ajustada pelo operador",
      "Transmissor de pressão, que lê a pressão de saída e mostra o valor na tela da IHM",
      "Manômetro analógico, para acompanhar e dar redundância à pressão testada na linha de saída",
    ],
    why: {
      title: "Aplicações típicas",
      items: ["Testes de conexões", "Testes de válvulas", "Testes de tubulações"],
    },
    pdfs: [
      {
        name: "Catálogo — unidade automática de pressurização de nitrogênio (até 20.000 psi)",
        href: "/downloads/pneumatica-pressurizacao-nitrogenio.pdf",
        note: "PDF em português.",
      },
    ],
    cta: {
      title: "Precisa de uma unidade de pressurização de nitrogênio?",
      text: "Informe a pressão de teste, o número de corpos de prova e o gás. Para outras pressões, vazões e fluidos, consulte nosso departamento técnico.",
    },
  },

  "unidades-customizadas": {
    intro: [
      "Unidades e equipamentos desenvolvidos e montados conforme a exigência do cliente.",
      "Depois de um entendimento entre o nosso departamento técnico e o do cliente ou usuário, levantam-se todas as necessidades. Com elas, elabora-se o equipamento e, em seguida, um orçamento exclusivo para a aplicação.",
      "A MAGRAL usa sempre componentes e dispositivos de alto padrão de qualidade, para garantir ótimo desempenho.",
    ],
    pdfs: [
      {
        name: "Catálogo — unidades de potência hidráulica e pneumática MAGRAL",
        href: "/downloads/pneumatica-unidades-customizadas.pdf",
        note: "PDF em português, com 7 páginas: banco de acumuladores, booster station, unidade de nitrogênio, central de fluido, painel de controle, HPU e unidades portáteis para teste hidrostático.",
      },
    ],
    cta: {
      title: "Precisa de uma unidade customizada?",
      text: "Conte a sua necessidade: pressões, fluidos e aplicação. A equipe técnica desenvolve o equipamento e o orçamento.",
    },
  },
};
