// Type checking for required environment variables
interface Config {
  isMock: boolean;
  userPoolId: string;
  userPoolClientId: string;
  identityPoolId: string;
  apiUrl: string; // ✅ ganti dari serverUrl ke apiUrl
}

const getConfig = (): Config => ({
  isMock: import.meta.env.VITE_IS_MOCK === 'true', // ✅ sinkron dengan .env
  userPoolId: import.meta.env.VITE_USER_POOL_ID ?? '',
  userPoolClientId: import.meta.env.VITE_USER_POOL_CLIENT_ID ?? '',
  identityPoolId: import.meta.env.VITE_IDENTITY_POOL_ID ?? '',
  apiUrl: import.meta.env.VITE_API_URL ?? '', // ✅ ambil dari .env
});

export const config = getConfig();

