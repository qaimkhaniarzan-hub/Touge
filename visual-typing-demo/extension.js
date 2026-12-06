const vscode = require('vscode');

let timer;
let sourceChars = [];
let sourcePosition = 0;
let targetUri;
let paused = false;
let generation = 0;
let status;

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
  if (timer) {
    vscode.window.showWarningMessage('A visual typing session is already running.');
    return;
  }

  const target = vscode.window.activeTextEditor;
  if (!target) {
    vscode.window.showErrorMessage('Open the empty destination file in VS Code, then run Start from File.');
    return;
  }
  if (target.document.getText().length !== 0) {
    vscode.window.showErrorMessage('The active destination document must be empty. Open a new empty file first.');
    return;
  }

  const sourceUri = await vscode.window.showOpenDialog({
    canSelectMany: false,
    openLabel: 'Choose source code file',
  });
  if (!sourceUri?.length) return;

  try {
    const text = new TextDecoder('utf-8').decode(await vscode.workspace.fs.readFile(sourceUri[0]));
    sourceChars = Array.from(text.replace(/\r\n/g, '\n').replace(/\r/g, '\n'));
  } catch (err) {
    vscode.window.showErrorMessage(`Could not read source file: ${err.message}`);
    return;
  }

  if (!sourceChars.length) {
    vscode.window.showErrorMessage('The selected source file is empty.');
    return;
  }

  position = 0;
  paused = false;
  const myGeneration = ++generation;
  targetUri = vscode.Uri.file(sourceUri[0].fsPath.replace(/index\.html$/, 'Indexed.html'));
  status.text = '$(play) Visual typing';
  status.tooltip = 'Click to pause/resume. Command Palette also has Pause / Resume and Stop.';
  status.show();
  vscode.window.showInformationMessage('Visual typing started. You can use other apps; VS Code is not receiving OS keystrokes.');
  schedule(myGeneration, 100);
}

function schedule(myGeneration, delay) {
  timer = setTimeout(() => tick(myGeneration), delay);
}

async function tick(myGeneration) {
  if (myGeneration !== generation || paused) {
    timer = undefined;
    return;
  }
  if (position >= sourceChars.length) {
    timer = undefined;
    status.hide();
    vscode.window.showInformationMessage('Visual typing finished. Review and save the destination document when ready.');
    return;
  }

  const editor = vscode.window.visibleTextEditors.find(e => e.document.uri.toString() === targetUri.toString());
  if (!editor) {
    // Do not type into another document. Pause until the target editor is open again.
    paused = true;
    timer = undefined;
    status.text = '$(debug-pause) Visual typing paused — reopen target';
    vscode.window.showWarningMessage('The destination editor is no longer open. Reopen it, then use Visual Typing Demo: Pause / Resume.');
    return;
  }

  const ch = sourceChars[position];
  const insert = ch === '\r' ? '' : ch;
  if (insert) {
    const at = editor.document.positionAt(editor.document.getText().length);
    const ok = await editor.edit(edit => edit.insert(at, insert), { undoStopBefore: false, undoStopAfter: false });
    if (!ok) {
      paused = true;
      timer = undefined;
      status.text = '$(debug-pause) Visual typing paused — edit failed';
      vscode.window.showErrorMessage('VS Code could not update the destination. Session paused to avoid losing your place.');
      return;
    }
  }
  position += 1;

  const cfg = vscode.workspace.getConfiguration('visualTypingDemo');
  const base = cfg.get('delayMs', 190);
  let delay = base * (0.65 + Math.random() * 0.7);
  if ('{}()[]<>;:'.includes(ch)) delay *= 1.35;
  if (ch === '\n') delay = 100 + Math.random() * 220;
  if (cfg.get('randomBreaks', true) && Math.random() < 0.00012) {
    delay += 1000 + Math.random() * 6000;
  }
  if (position % 500 === 0) {
    const progress = Math.floor(position / sourceChars.length * 100);
    status.text = `$(edit) Visual typing ${progress}%`;
    status.show();
  }
  schedule(myGeneration, delay);
}

function pauseResume() {
  if (!sourceChars.length || position >= sourceChars.length) {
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
    status.text = '$(play) Visual typing';
    schedule(generation, 0);
  }
}

function stop() {
  if (timer) clearTimeout(timer);
  timer = undefined;
  generation += 1;
  paused = false;
  sourceChars = [];
  position = 0;
  targetUri = undefined;
  status?.hide();
}

function deactivate() {
  stop();
}

module.exports = { activate, deactivate };