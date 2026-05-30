export const CONFIG = {
  CONTRACT_ADDRESS: process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '11111111111111111111111111111111',
  TWITTER_HANDLE: process.env.NEXT_PUBLIC_TWITTER_HANDLE || '@OBSYSProtocol',
  CHAIN: process.env.NEXT_PUBLIC_CHAIN || 'solana',
  PROJECT_NAME: 'OBSYS',
  PROJECT_FULL_NAME: 'Observer Consistency Analysis System',
} as const;
