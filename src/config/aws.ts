// AWS Configuration
// All credentials and endpoints from environment variables

export const awsConfig = {
  region: import.meta.env.VITE_AWS_REGION || 'us-east-1',
  userPoolId: import.meta.env.VITE_AWS_USER_POOL_ID || '',
  userPoolWebClientId: import.meta.env.VITE_AWS_USER_POOL_WEB_CLIENT_ID || '',
  appSyncEndpoint: import.meta.env.VITE_AWS_APPSYNC_ENDPOINT || '',
  appSyncApiKey: import.meta.env.VITE_AWS_APPSYNC_API_KEY || '',
};

export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

export function isAwsConfigured(): boolean {
  return !!(
    awsConfig.region &&
    awsConfig.userPoolId &&
    awsConfig.userPoolWebClientId &&
    awsConfig.appSyncEndpoint
  );
}
