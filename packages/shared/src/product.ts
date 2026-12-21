// Shared by Node scripts, app builds and the merge helper. Keep this module dependency-free.
export const PRODUCT_NAME = "Q3-lab";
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

export const REPOSITORY_OWNER = "eugene-ganshin";
export const REPOSITORY_NAME = "q3-lab";
export const REPOSITORY = `${REPOSITORY_OWNER}/${REPOSITORY_NAME}`;
export const NPM_PACKAGE = "@eugene-ganshin/q3-lab";
export const NPM_LAUNCHER_ENTRY = `bin/${CLI_NAME}.mjs`;
