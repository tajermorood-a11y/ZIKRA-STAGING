// Dynamic Expo config: preserve app.json and inject Stallion only from environment variables.
const baseConfig = require('./app.json').expo;

module.exports = () => {
  const projectId = process.env.STALLION_PROJECT_ID;
  const appToken = process.env.STALLION_APP_TOKEN;
  const publicSigningKey = process.env.STALLION_PUBLIC_SIGNING_KEY;
  const configured = Boolean(projectId && appToken);

  // Never produce an EAS binary that appears ready but has no Stallion native integration.
  if (process.env.EAS_BUILD === 'true' && !configured) {
    throw new Error(
      'Stallion is not configured. Set STALLION_PROJECT_ID and STALLION_APP_TOKEN in the EAS environment.'
    );
  }

  const plugins = [...(baseConfig.plugins || [])];
  if (configured) {
    const stallionOptions = { projectId, appToken };
    if (publicSigningKey) stallionOptions.publicSigningKey = publicSigningKey;
    plugins.push(['expo-stallion-plugin', stallionOptions]);
  }

  return {
    ...baseConfig,
    plugins,
    extra: {
      ...(baseConfig.extra || {}),
      stallion: { enabled: configured },
    },
  };
};
