const test = require('node:test');
const assert = require('node:assert/strict');

const { getCozyGirlSkin, applySkin } = require('../skin');
const { activateWithDeps } = require('../extension');

test('getCozyGirlSkin exposes theme name and core visual settings', () => {
  const skin = getCozyGirlSkin();

  assert.equal(skin.themeName, 'Cozy Girl Blush');
  assert.ok(skin.settings);
  assert.equal(skin.settings['workbench.colorTheme'], 'Cozy Girl Blush');
  assert.equal(
    skin.settings['workbench.fontFamily'],
    "'Avenir Next Rounded', 'Nunito', 'Quicksand', 'Avenir', 'Helvetica Neue', sans-serif"
  );
  assert.equal(skin.settings['editor.cursorBlinking'], 'smooth');
  assert.equal(skin.settings['editor.cursorStyle'], 'line-thin');
  assert.equal(skin.settings['editor.fontLigatures'], true);
});

test('applySkin updates each setting with the provided target', async () => {
  const updates = [];
  const config = {
    update: async (key, value, target) => {
      updates.push({ key, value, target });
    },
  };

  const skin = getCozyGirlSkin();
  const target = 'global';

  await applySkin(config, skin, target);

  assert.ok(updates.length > 0);
  assert.ok(updates.find((entry) => entry.key === 'workbench.colorTheme'));
  assert.ok(updates.every((entry) => entry.target === target));
});

test('activateWithDeps registers the command and applies the skin', async () => {
  const updates = [];
  const disposables = [];
  const commands = {
    registerCommand: (commandId, handler) => {
      return {
        commandId,
        handler,
        dispose: () => {},
      };
    },
  };
  const workspace = {
    getConfiguration: () => ({
      update: async (key, value, target) => {
        updates.push({ key, value, target });
      },
    }),
  };
  const vscode = {
    commands,
    workspace,
    ConfigurationTarget: { Global: 'global' },
  };
  const context = { subscriptions: disposables };

  const disposable = activateWithDeps(context, vscode);
  assert.equal(disposable.commandId, 'cursor-pretty.applyCozyGirlSkin');

  await disposable.handler();

  assert.ok(
    updates.find((entry) => entry.key === 'workbench.colorTheme'),
    'expected theme update'
  );
  assert.equal(context.subscriptions.length, 1);
});
