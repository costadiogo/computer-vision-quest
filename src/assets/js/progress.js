export function createProgressService(houses, state) {
  const allBattles = () => houses.flatMap((house) => house.semanas.flatMap((week) => week.batalhas.map((battle) => ({ ...battle, casaId: house.id, casaOrdem: house.ordem, casaTitulo: house.titulo, semanaTitulo: week.titulo }))));
  const getCasaStats = (house) => { const battles = house.semanas.flatMap((week) => week.batalhas); const done = battles.filter((battle) => state.completedBattles[battle.id]).length; return { total: battles.length, done, pct: battles.length ? Math.round(done / battles.length * 100) : 0 }; };
  const getMundo1Stats = () => { const battles = allBattles(); const done = battles.filter((battle) => state.completedBattles[battle.id]).length; return { total: battles.length, done, pct: battles.length ? Math.round(done / battles.length * 100) : 0 }; };
  const getRankByPercentage = (pct) => pct === 0 ? 'Aspirante a Cavaleiro de Bronze' : pct < 20 ? 'Cavaleiro de Bronze (Despertando o Cosmo)' : pct < 45 ? 'Cavaleiro de Prata (Domínio Vetorial)' : pct < 75 ? 'Cavaleiro de Ouro (Sétimo Sentido Ativo)' : pct < 100 ? 'Guardião das Doze Casas' : 'Cavaleiro Divino — Mundo 01 Conquistado!';
  return { getCasaStats, getMundo1Stats, getRankByPercentage, getNextPendingBattle: () => allBattles().find((battle) => !state.completedBattles[battle.id]) || null };
}
