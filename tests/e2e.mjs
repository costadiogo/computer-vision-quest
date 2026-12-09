const endpoint = await waitForEndpoint('http://127.0.0.1:9223/json');
const page = endpoint.find((target) => target.type === 'page');
if (!page) throw new Error('Página de teste não encontrada.');

const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});

let sequence = 0;
const pending = new Map();
const browserErrors = [];
socket.addEventListener('message', ({ data }) => {
  const message = JSON.parse(data);
  if (message.method === 'Runtime.exceptionThrown') browserErrors.push(message.params.exceptionDetails.text);
  if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') browserErrors.push(message.params.entry.text);
  if (!message.id || !pending.has(message.id)) return;
  const { resolve, reject } = pending.get(message.id);
  pending.delete(message.id);
  message.error ? reject(new Error(message.error.message)) : resolve(message.result);
});

function command(method, params = {}) {
  const id = ++sequence;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

async function evaluate(expression) {
  const result = await command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

await command('Runtime.enable');
await command('Log.enable');
await command('Page.enable');
await command('Page.navigate', { url: 'http://127.0.0.1:4173/' });
await delay(2500);

const results = {};
results.initial = await evaluate(`({ worldCards: document.querySelectorAll('.world-card-background').length, initialMapVisible: document.body.textContent.includes('Mapa dos Seis Mundos'), unlockedWorlds: [...document.querySelectorAll('.world-card-background')].filter((card) => card.textContent.includes('DESBLOQUEADO')).length, lockedWorlds: [...document.querySelectorAll('.world-card-background')].filter((card) => card.textContent.includes('BLOQUEADO')).length, backgrounds: [...document.querySelectorAll('.world-card-background')].map((card) => getComputedStyle(card).backgroundImage.includes('mundo_')) })`);
results.interaction = await evaluate(`(() => { showView('worlds'); const worldsVisible = document.body.textContent.includes('Mapa dos Seis Mundos'); showView('mundo1'); openCasa('casa-01'); toggleBattle('w49-seg'); const progressAfterComplete = document.getElementById('global-progress-text').textContent; toggleBattle('w49-seg'); const reopened = !JSON.parse(localStorage.getItem('cv_quest_santuario_v1')).completedBattles['w49-seg']; toggleBattle('w49-seg'); saveHouseNote('casa-01', 'teste automatizado'); const saved = JSON.parse(localStorage.getItem('cv_quest_santuario_v1')); return { worldsVisible, detailVisible: document.body.textContent.includes('Diário de Treinamento'), completed: saved.completedBattles['w49-seg'] === true, reopened, progressAfterComplete, note: saved.houseNotes['casa-01'] }; })()`);
await command('Page.reload', { ignoreCache: true });
await delay(2000);
results.persistence = await evaluate(`(() => { const saved = JSON.parse(localStorage.getItem('cv_quest_santuario_v1')); openBackupModal(); return { completed: saved.completedBattles['w49-seg'] === true, note: saved.houseNotes['casa-01'], backupHasBattle: document.getElementById('backup-textarea').value.includes('w49-seg') }; })()`);
results.restore = await evaluate(`(() => { document.getElementById('backup-textarea').value = JSON.stringify({ completedBattles: {}, houseNotes: { 'casa-01': 'restaurado' }, customCardImages: {} }); document.getElementById('modal-confirm').click(); const saved = JSON.parse(localStorage.getItem('cv_quest_santuario_v1')); return { cleared: !saved.completedBattles['w49-seg'], note: saved.houseNotes['casa-01'] }; })()`);
results.browserErrors = browserErrors;

console.log(JSON.stringify(results, null, 2));
socket.close();

if (results.initial.worldCards !== 6 || !results.initial.initialMapVisible || results.initial.unlockedWorlds !== 1 || results.initial.lockedWorlds !== 5 || results.initial.backgrounds.some((loaded) => !loaded) || !results.interaction.worldsVisible || !results.interaction.detailVisible || !results.interaction.completed || !results.interaction.reopened || !results.interaction.progressAfterComplete.startsWith('2%') || results.interaction.note !== 'teste automatizado' || !results.persistence.completed || !results.persistence.backupHasBattle || !results.restore.cleared || results.restore.note !== 'restaurado' || results.browserErrors.length) process.exitCode = 1;

async function waitForEndpoint(url) {
  for (let attempt = 0; attempt < 30; attempt++) {
    try { const response = await fetch(url); if (response.ok) return response.json(); } catch {}
    await delay(250);
  }
  throw new Error('Endpoint do navegador indisponível.');
}

function delay(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
