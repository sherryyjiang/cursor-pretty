const { getCozyGirlSkin, applySkin } = require('./skin');

const COMMAND_ID = 'cursor-pretty.applyCozyGirlSkin';

function activateWithDeps(context, vscode) {
  const disposable = vscode.commands.registerCommand(COMMAND_ID, async () => {
    const configuration = vscode.workspace.getConfiguration();
    const skin = getCozyGirlSkin();

    await applySkin(configuration, skin, vscode.ConfigurationTarget.Global);
  });

  if (context && Array.isArray(context.subscriptions)) {
    context.subscriptions.push(disposable);
  }

  return disposable;
}

function activate(context) {
  const vscode = require('vscode');
  return activateWithDeps(context, vscode);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
  activateWithDeps,
  COMMAND_ID,
};
