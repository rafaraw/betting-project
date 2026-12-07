// Dataset atualizado a partir de pesquisa ao vivo em 07/12/2026.
// Nenhuma das quatro competições monitoradas tem partida marcada para os próximos 7 dias: o Brasileirão 2026
// terminou em 02/12 (38ª e última rodada) e a Copa do Brasil 2026 teve sua final (jogo único) em 06/12 — ambas
// as temporadas já estão encerradas. A Sul-Americana e a Libertadores já haviam terminado em novembro (finais
// em 21/11 e 28/11, respectivamente, ver statusNota de cada uma). As quatro competições ficam "pausadas" até o
// início dos respectivos calendários de 2027, segundo os calendários oficiais divulgados pela CBF (09/10/2026)
// e pela CONMEBOL (25/08/2026): Copa do Brasil em 06/01/2027, Brasileirão em 27/01/2027 (Supercopa Rei em
// 24/01/2027), Libertadores (fase preliminar, ida) em 03/02/2027 e Sul-Americana (1ª fase, agora em ida e
// volta) em 03/03/2027. Por não haver nenhum jogo nas quatro competições na janela desta atualização, a The
// Odds API não foi consultada nesta semana — não há mercado a buscar para nenhum confronto.
// A tabela final do Brasileirão 2026 foi reconstruída cruzando múltiplas fontes de busca (DOL, Diário do Pará,
// Espaço do Povo, Arqtricolor, Correio 24 Horas) — os números batem entre as fontes para as 15 primeiras
// posições (incluindo saldo de gols), mas o saldo de gols da 16ª à 20ª posição não foi confirmado nessas fontes
// e aparece como null abaixo; não houve confirmação direta na página oficial da CBF (fora do alcance desta
// busca). O resultado da final da Copa do Brasil (06/12) e o da 38ª rodada do Brasileirão (02/12) foram
// confirmados por múltiplas fontes convergentes (ver notas de cada competição).
const DATASET = {
  updatedAt: "2026-12-07T10:30:00-03:00",

  competitions: [
    {
      id: "copadobrasil",
      nome: "Copa do Brasil",
      status: "pausada",
      statusNota: "A temporada 2026 já terminou. Na final única, em 06/12, no Estádio Mané Garrincha, em Brasília, o Palmeiras venceu o Grêmio por 2x1 (gols de Flaco López, de pênalti, e Jhon Arias, para o Palmeiras, e de Wallace, para o Grêmio, que ficou com um jogador a menos no fim) e conquistou o seu 5º título da competição (pentacampeão), diante de 67.072 torcedores — resultado confirmado por múltiplas fontes convergentes (Futebol Interior, Itatiaia, Gazeta Esportiva, CNN Brasil). Com o título, o Palmeiras completou a tríplice coroa de 2026 (Brasileirão vice-campeão, Libertadores e Copa do Brasil campeão). Pela regra da CBF, o vice-campeão (Grêmio) herda a vaga de Libertadores 2027 que seria do campeão, já que o Palmeiras se qualificou para a Libertadores por outras vias — Grêmio confirmado na fase de grupos da Libertadores 2027 por este motivo, mesmo tendo terminado apenas na 16ª posição do Brasileirão (ver competição Brasileirão). Não há jogos da Copa do Brasil nos próximos 7 dias: a próxima edição (2027) só começa em 06/01/2027, com a 1ª fase, segundo o calendário oficial divulgado pela CBF em 09/10/2026 (final da edição de 2027 prevista para 05/12/2027). A data do sorteio da 1ª fase de 2027 não foi confirmada nesta busca.",
      tabela: null,
      partidas: [],
    },
    {
      id: "brasileirao",
      nome: "Brasileirão Série A",
      status: "pausada",
      statusNota: "A temporada 2026 terminou em 02/12, com a 38ª e última rodada disputada simultaneamente. O Flamengo é campeão com 82 pontos (título já confirmado matematicamente desde a 36ª rodada, em 21/11). Na rodada final, destaques: Bahia venceu o Atlético-MG por 2x1, na Fonte Nova (gols de Sanabria e Kanu), e ficou com a 5ª colocação e a última vaga direta na fase de grupos da Libertadores 2027, após o Athletico-PR tropeçar (derrota por 3x0 para o Mirassol) — Athletico-PR (6º) e Santos (7º) disputam a fase preliminar da Libertadores 2027. Na Sul-Americana 2027, entram RB Bragantino, Vasco da Gama, Atlético-MG, São Paulo, Corinthians e Coritiba (8º ao 13º lugar). No Z4, Botafogo (perdeu de 4x0 para o Santos) e Internacional (perdeu de 3x2 para o Cruzeiro, gol de Wesley nos acréscimos) caem para a Série B 2027, junto com Remo e Chapecoense (já rebaixados havia rodadas). Grêmio escapou do rebaixamento vencendo o Mirassol por 1x0 em casa, terminando na 16ª posição (44 pts) — Grêmio e Mirassol (15º, também 44 pts) ficaram na mesma pontuação e o desempate entre os dois foi por número de cartões amarelos, favorável ao Mirassol; Vitória (14º, também 44 pts) teve a permanência confirmada antes da rodada final. Fontes (DOL, Diário do Pará, Espaço do Povo, Arqtricolor, Correio 24 Horas) convergem nesses números; saldo de gols do 16º ao 20º colocado não foi confirmado nesta busca. Não há jogos do Brasileirão nos próximos 7 dias: a temporada 2027 só começa em 27/01/2027 (Supercopa Rei em 24/01/2027), segundo o calendário oficial divulgado pela CBF em 09/10/2026. A tabela abaixo é a classificação final da temporada 2026, mantida como referência até a estreia da temporada 2027.",
      tabela: [
        { pos: 1, time: "Flamengo", pts: 82, sg: "+43", tag: "Campeão / Libertadores" },
        { pos: 2, time: "Palmeiras", pts: 75, sg: "+35", tag: "Libertadores (tríplice coroa 2026)" },
        { pos: 3, time: "Cruzeiro", pts: 72, sg: "+11", tag: "Libertadores" },
        { pos: 4, time: "Fluminense", pts: 63, sg: "+13", tag: "Libertadores" },
        { pos: 5, time: "Bahia", pts: 60, sg: "+6", tag: "Libertadores (direta)" },
        { pos: 6, time: "Athletico-PR", pts: 58, sg: "+6", tag: "Pré-Libertadores" },
        { pos: 7, time: "Santos", pts: 56, sg: "+5", tag: "Pré-Libertadores" },
        { pos: 8, time: "RB Bragantino", pts: 53, sg: "+5", tag: "Sul-Americana" },
        { pos: 9, time: "Vasco da Gama", pts: 53, sg: "0", tag: "Sul-Americana" },
        { pos: 10, time: "Atlético-MG", pts: 52, sg: "+1", tag: "Sul-Americana" },
        { pos: 11, time: "São Paulo", pts: 49, sg: "+1", tag: "Sul-Americana" },
        { pos: 12, time: "Corinthians", pts: 47, sg: "+3", tag: "Sul-Americana" },
        { pos: 13, time: "Coritiba", pts: 47, sg: "-11", tag: "Sul-Americana" },
        { pos: 14, time: "Vitória", pts: 44, sg: "-16", tag: "" },
        { pos: 15, time: "Mirassol", pts: 44, sg: "-8", tag: "" },
        { pos: 16, time: "Grêmio", pts: 44, sg: null, tag: "Libertadores (via final da Copa do Brasil)" },
        { pos: 17, time: "Botafogo", pts: 43, sg: null, tag: "Rebaixado" },
        { pos: 18, time: "Internacional", pts: 41, sg: null, tag: "Rebaixado" },
        { pos: 19, time: "Remo", pts: 32, sg: null, tag: "Rebaixado" },
        { pos: 20, time: "Chapecoense", pts: 25, sg: null, tag: "Rebaixado" },
      ],
      partidas: [],
    },
    {
      id: "sulamericana",
      nome: "CONMEBOL Sul-Americana",
      status: "pausada",
      statusNota: "A temporada 2026 já terminou — não há jogos nos próximos 7 dias. A final foi disputada em 21/11, em partida única, no Estádio Metropolitano Roberto Meléndez, em Barranquilla (Colômbia), entre Atlético-MG e Lanús (ARG): o Lanús venceu nos pênaltis e é bicampeão da Sul-Americana, com o Atlético-MG ficando com o vice-campeonato (ver atualizações anteriores deste arquivo para mais detalhes). A próxima edição (2027) só começa em 03/03/2027, com a 1ª fase — que passa a ser disputada em jogos de ida e volta a partir desta edição, mudança de formato anunciada pela CONMEBOL em 25/08/2026 (fase de grupos prevista para abril/maio de 2027 e final em novembro de 2027). Nenhum clube brasileiro tem jogo marcado na janela desta atualização.",
      tabela: null,
      partidas: [],
    },
    {
      id: "libertadores",
      nome: "CONMEBOL Libertadores",
      status: "pausada",
      statusNota: "A temporada 2026 já terminou — não há jogos nos próximos 7 dias. A final foi disputada em 28/11, em partida única, no Estádio Centenário, em Montevidéu, entre Palmeiras e Estudiantes de La Plata (ARG). O Palmeiras venceu por 1x0, gol de Ramón Sosa, e conquistou o seu quarto título (tetracampeão) — ver atualizações anteriores deste arquivo para mais detalhes. A próxima edição (2027) só começa em 03/02/2027, com a fase preliminar (jogo de ida; volta em 10/02/2027), segundo o calendário oficial divulgado pela CONMEBOL em 25/08/2026 (fase de grupos a partir de 07/04/2027 e final prevista para 20/11/2027, com pausa durante a Copa do Mundo Feminina de 2027, no Brasil). Nenhum clube brasileiro tem jogo marcado na janela desta atualização.",
      tabela: null,
      partidas: [],
    },
  ],
};
