// Shared by Node scripts, app builds and the merge helper. Keep this module dependency-free.
export const PRODUCT_NAME = "Q3-Lab";
export const CLI_NAME = "q3lab";
export const APP_ID = "com.quantron.q3lab";
export const APP_SCHEME = "q3lab";
export const DEV_APP_ID = `${APP_ID}.dev`;
export const DEV_APP_SCHEME = `${APP_SCHEME}-dev`;
export const HOME_DIRECTORY = ".q3lab";
export const ENV_PREFIX = "Q3LAB_";
export const HOME_ENV = `${ENV_PREFIX}HOME`;
export const PORT_ENV = `${ENV_PREFIX}PORT`;

export const SERVER_PORT = 4773;
export const DEV_SERVER_PORT = 14773;
export const DEV_WEB_PORT = 6733;

export const REPOSITORY_URL = "https://gitverse.ru/quantron/q3lab";

// GitHub-specific release clients must only send their credentials to GitHub.
export const GITHUB_RELEASE_REPOSITORY = "eugene-ganshin/q3-lab";
export const NPM_PACKAGE = "@eugene-ganshin/q3-lab";
export const NPM_LAUNCHER_ENTRY = `bin/${CLI_NAME}.mjs`;
