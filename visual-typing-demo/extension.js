const vscode = require('vscode');
const path = require('path');

let timer;
let autosaveTimer;
let saveInProgress = false;
let sourceChars = [];
let sourcePosition = 0;
let sessionBaseDelay = 190;
let targetPosition;
let lastInsertedRange;
let targetUri;
let targetDocument;
let paused = false;
let pendingTypo = false;
let generation = 0;
let status;

const NEIGHBORS = {
  a: 'qwsz', b: 'vghn', c: 'xdfv', d: 'serfcx', e: 'wrsd', f: 'drtgvc',
  g: 'ftyhbv', h: 'gyujnb', i: 'uojk', j: 'huikmn', k: 'jiolm', l: 'kop',
  m: 'njk', n: 'bhjm', o: 'ipkl', p: 'ol', q: 'wa', r: 'etdf', s: 'awedxz',
  t: 'ryfg', u: 'yihj', v: 'cfgb', w: 'qeas', x: 'zsdc', y: 'tugh', z: 'asx',
};

function activate(context) {
  status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  status.command = 'visualTypingDemo.pauseResume';
  status.tooltip = 'Click to pause or resume the Visual Typing Demo';
  context.subscriptions.push(status);

  context.subscriptions.push(
    vscode.commands.registerCommand('visualTypingDemo.start', start),
    vscode.commands.registerCommand('visualTypingDemo.pauseResume', pauseResume),
    vscode.commands.registerCommand('visualTypingDemo.stop', stop),
  );
}

async function start() {
  if (timer || (sourceChars.length && sourcePosition < sourceChars.length)) {
    vscode.window.showWarningMessage('A visual typing session is already active.');
    return;
  }

  const active = vscode.window.activeTextEditor;
  if (!active || active.document.isUntitled || active.document.uri.scheme !== 'file') {
    vscode.window.showErrorMessage('Open Indexed.html (or another file in the Touge folder), then run Visual Typing Demo: Start / Resume.');
    return;
  }

  const folder = path.dirname(active.document.uri.fsPath);
  const sourceUri = vscode.Uri.file(path.join(folder, 'index.html'));
  const destinationUri = vscode.Uri.file(path.join(folder, 'Indexed.html'));
  try {
    await vscode.workspace.fs.stat(sourceUri);
    await vscode.workspace.fs.stat(destinationUri);
  } catch {
    vscode.window.showErrorMessage(`Expected index.html and Indexed.html together in:\\n${folder}`);
    return;
  }

  let text;
  try {
    text = new TextDecoder('utf-8').decode(await vscode.workspace.fs.readFile(sourceUri));
  } catch (err) {
    vscode.window.showErrorMessage(`Could not read source index.html: ${err.message}`);
    return;
  }
  sourceChars = Array.from(normalizeNewlines(text));
  if (!sourceChars.length) {
    vscode.window.showErrorMessage('The source index.html is empty.');
    clearSession();
    return;
  }

  try {
    targetDocument = await vscode.workspace.openTextDocument(destinationUri);
    await vscode.window.showTextDocument(targetDocument, { preview: false, preserveFocus: false });
  } catch (err) {
    vscode.window.showErrorMessage(`Could not open Indexed.html: ${err.message}`);
    clearSession();
    return;
  }

  const destinationChars = Array.from(normalizeNewlines(targetDocument.getText()));
  let commonPrefix = 0;
  while (commonPrefix < destinationChars.length && commonPrefix < sourceChars.length &&
         destinationChars[commonPrefix] === sourceChars[commonPrefix]) {
    commonPrefix += 1;
  }

  let resumeAt;
  if (commonPrefix === destinationChars.length && destinationChars.length <= sourceChars.length) {
    resumeAt = destinationChars.length;
  } else {
    const alignedLength = Math.min(destinationChars.length, sourceChars.length);
    const mismatchPosition = positionFromChars(sourceChars, commonPrefix);
    const choice = await vscode.window.showWarningMessage(
      `Indexed.html differs from index.html after ${commonPrefix.toLocaleString()} matching characters. Repair only the mismatched tail and resume? The matching prefix will be preserved.`,
      { modal: true },
      'Repair tail and resume',
    );
    if (choice !== 'Repair tail and resume') {
      clearSession();
      return;
    }

    const documentEnd = targetDocument.positionAt(targetDocument.getText().length);
    const repair = new vscode.WorkspaceEdit();
    repair.replace(destinationUri, new vscode.Range(mismatchPosition, documentEnd), sourceChars.slice(commonPrefix, alignedLength).join(''));
    if (!(await vscode.workspace.applyEdit(repair))) {
      vscode.window.showErrorMessage('Could not repair Indexed.html, so the session was not started.');
      clearSession();
      return;
    }
    await targetDocument.save();
    resumeAt = alignedLength;
  }

  if (resumeAt >= sourceChars.length) {
    vscode.window.showInformationMessage('Indexed.html already matches all of index.html.');
    clearSession();
    return;
  }

  sourcePosition = resumeAt;
  targetPosition = positionFromChars(sourceChars, resumeAt);
  lastInsertedRange = undefined;
  targetUri = destinationUri;
  paused = false;
  pendingTypo = false;
  const session = ++generation;
  sessionBaseDelay = calculateBaseDelay(sourceChars, vscode.workspace.getConfiguration('visualTypingDemo'));
  status.text = `$(play) Visual typing ${Math.floor(resumeAt / sourceChars.length * 100)}%`;
  status.show();
  autosaveTimer = setInterval(() => {
    saveDestination(session).catch(err => vscode.window.showWarningMessage(`Visual typing autosave failed: ${err.message}`));
  }, 60_000);
  vscode.window.showInformationMessage(`Resuming Indexed.html at ${Math.floor(resumeAt / sourceChars.length * 100)}%. Source is the sibling index.html; autosaves every minute.`);
  schedule(session, 100);
}

function normalizeNewlines(text) {
  return text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}

function positionFromChars(chars, end) {
  let line = 0;
  let character = 0;
  for (let i = 0; i < end; i++) {
    if (chars[i] === '\n') {
      line += 1;
      character = 0;
    } else {
      character += chars[i].length;
    }
  }
  return new vscode.Position(line, character);
}

function calculateBaseDelay(chars, cfg) {
  const targetHours = cfg.get('targetDurationHours', 20);
  if (!(targetHours > 0)) return cfg.get('delayMs', 190);

  let normalUnits = 0;
  let newlines = 0;
  let letters = 0;
  let pausePunctuation = 0;
  for (const ch of chars) {
    if (ch === '\n') {
      newlines += 1;
      continue;
    }
    normalUnits += 1 + ('{}()[]<>;:'.includes(ch) ? 0.3 : 0);
    if (/^[a-z]$/i.test(ch)) letters += 1;
    if (/[.;})\]]/.test(ch)) pausePunctuation += 1;
  }

  // Estimate the fixed-time parts separately, then set the average key delay
  // so the expected total session duration approximates the chosen target.
  const newlineSeconds = newlines * 0.215;
  const thinkingSeconds = pausePunctuation * 0.08 * 1.15;
  const typoProbability = 0.002;
  const typoFixedSeconds = letters * typoProbability * 0.3;
  const typoDelayUnits = letters * typoProbability * 2;
  const breakSeconds = chars.length * 0.000035 * 17.5;
  const totalMs = targetHours * 60 * 60 * 1000;
  const fixedMs = (newlineSeconds + thinkingSeconds + typoFixedSeconds + breakSeconds) * 1000;
  const delayUnits = normalUnits + typoDelayUnits;
  const calculated = (totalMs - fixedMs) / Math.max(delayUnits, 1);
  if (calculated > 2000) {
    vscode.window.showWarningMessage('The selected duration is too long for the current per-character delay limit; the animation will finish sooner than requested.');
  }
  return Math.max(25, Math.min(2000, calculated));
}

function schedule(session, delay) {
  if (session !== generation || paused) return;
  timer = setTimeout(() => {
    timer = undefined;
    tick(session).catch(err => pauseOnError(`Visual typing paused: ${err.message}`));
  }, delay);
}

async function ensureTarget() {
  if (!targetDocument || targetDocument.isClosed) {
    targetDocument = await vscode.workspace.openTextDocument(targetUri);
  }
}

async function applyAndTrack(edit) {
  await ensureTarget();
  const applied = await vscode.workspace.applyEdit(edit);
  if (!applied) throw new Error('VS Code could not update the destination document');
}

async function saveDestination(session = generation) {
  if (session !== generation || saveInProgress || !targetUri) return;
  saveInProgress = true;
  try {
    await ensureTarget();
    if (targetDocument.isDirty) await targetDocument.save();
  } finally {
    saveInProgress = false;
  }
}

function positionAfter(position, ch) {
  return ch === '\n'
    ? new vscode.Position(position.line + 1, 0)
    : new vscode.Position(position.line, position.character + ch.length);
}

async function tick(session) {
  if (session !== generation || paused) return;

  if (sourcePosition >= sourceChars.length && !pendingTypo) {
    await ensureTarget();
    status.hide();
    const ok = await targetDocument.save();
    if (autosaveTimer) clearInterval(autosaveTimer);
    autosaveTimer = undefined;
    if (ok) vscode.window.showInformationMessage('Visual typing finished and the destination was saved.');
    else vscode.window.showWarningMessage('Visual typing finished; save the destination document when ready.');
    clearSession();
    return;
  }

  await ensureTarget();

  if (pendingTypo) {
    const edit = new vscode.WorkspaceEdit();
    edit.delete(targetUri, lastInsertedRange);
    await applyAndTrack(edit);
    targetPosition = lastInsertedRange.start;
    lastInsertedRange = undefined;
    pendingTypo = false;
    schedule(session, 140 + Math.random() * 320);
    return;
  }

  const ch = sourceChars[sourcePosition];
  let shownChar = ch;
  if (/^[a-z]$/i.test(ch) && Math.random() < 0.002) {
    const options = NEIGHBORS[ch.toLowerCase()];
    shownChar = options[Math.floor(Math.random() * options.length)];
    if (ch === ch.toUpperCase()) shownChar = shownChar.toUpperCase();
    pendingTypo = true;
  }

  const start = targetPosition;
  const end = positionAfter(start, shownChar);
  const edit = new vscode.WorkspaceEdit();
  edit.insert(targetUri, start, shownChar);
  await applyAndTrack(edit);
  targetPosition = end;
  if (pendingTypo) {
    lastInsertedRange = new vscode.Range(start, end);
  } else {
    sourcePosition += 1;
  }

  if (!pendingTypo && sourcePosition % 5000 === 0) {
    await saveDestination(session);
  }

  const cfg = vscode.workspace.getConfiguration('visualTypingDemo');
  let delay = sessionBaseDelay * (0.65 + Math.random() * 0.7);
  if ('{}()[]<>;:'.includes(ch)) delay *= 1.3;
  if (ch === '\n') delay = 90 + Math.random() * 250;
  else if (/[.;})\]]/.test(ch) && Math.random() < 0.08) delay += 400 + Math.random() * 1500;
  if (cfg.get('randomBreaks', true) && Math.random() < 0.000035) {
    delay += 5000 + Math.random() * 25000;
  }

  if (sourcePosition % 500 === 0) {
    const progress = Math.floor(sourcePosition / sourceChars.length * 100);
    status.text = `$(edit) Visual typing ${progress}%`;
    status.show();
  }
  schedule(session, delay);
}

function pauseOnError(message) {
  paused = true;
  if (timer) clearTimeout(timer);
  timer = undefined;
  status.text = '$(debug-pause) Visual typing paused';
  status.show();
  vscode.window.showWarningMessage(message);
}

function pauseResume() {
  if (!sourceChars.length || (sourcePosition >= sourceChars.length && !pendingTypo)) {
    vscode.window.showInformationMessage('No visual typing session is active.');
    return;
  }
  paused = !paused;
  if (paused) {
    if (timer) clearTimeout(timer);
    timer = undefined;
    status.text = '$(debug-pause) Visual typing paused';
    status.show();
  } else {
    status.text = `$(play) Visual typing ${Math.floor(sourcePosition / sourceChars.length * 100)}%`;
    schedule(generation, 0);
  }
}

function clearSession() {
  if (timer) clearTimeout(timer);
  if (autosaveTimer) clearInterval(autosaveTimer);
  timer = undefined;
  autosaveTimer = undefined;
  saveInProgress = false;
  paused = false;
  pendingTypo = false;
  sourceChars = [];
  sourcePosition = 0;
  sessionBaseDelay = 190;
  targetPosition = undefined;
  lastInsertedRange = undefined;
  targetUri = undefined;
  targetDocument = undefined;
  status?.hide();
}

function stop() {
  generation += 1;
  clearSession();
}

function deactivate() {
  stop();
}

module.exports = { activate, deactivate };
