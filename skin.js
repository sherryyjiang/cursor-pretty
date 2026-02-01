const COZY_GIRL_THEME_NAME = 'Cozy Girl Blush';

const DEFAULT_CODE_FONT = "'JetBrains Mono', 'Fira Code', Menlo, Monaco, 'Courier New', monospace";
const DEFAULT_UI_FONT =
  "'Avenir Next Rounded', 'Nunito', 'Quicksand', 'Avenir', 'Helvetica Neue', sans-serif";

function getCozyGirlSkin() {
  return {
    themeName: COZY_GIRL_THEME_NAME,
    settings: {
      'workbench.colorTheme': COZY_GIRL_THEME_NAME,
      'workbench.fontFamily': DEFAULT_UI_FONT,
      'editor.cursorBlinking': 'smooth',
      'editor.cursorStyle': 'line-thin',
      'editor.fontLigatures': true,
      'editor.fontFamily': DEFAULT_CODE_FONT,
      'terminal.integrated.fontFamily': DEFAULT_CODE_FONT,
    },
  };
}

async function applySkin(configuration, skin, target) {
  if (!configuration || typeof configuration.update !== 'function') {
    throw new Error('applySkin requires a configuration with update()');
  }
  if (!skin || !skin.settings) {
    throw new Error('applySkin requires a skin with settings');
  }

  const updates = Object.entries(skin.settings).map(([key, value]) =>
    configuration.update(key, value, target)
  );

  await Promise.all(updates);
}

module.exports = {
  COZY_GIRL_THEME_NAME,
  getCozyGirlSkin,
  applySkin,
};
