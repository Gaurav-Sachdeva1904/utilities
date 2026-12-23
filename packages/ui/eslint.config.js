import baseConfig from '@utilities/configs/lint/config.frontend.js';

export default [...baseConfig, { ignores: ['**/generatedThemeColors.ts'] }];
