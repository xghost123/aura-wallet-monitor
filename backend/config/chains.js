module.exports = {
  ethereum: {
    name: 'Ethereum',
    rpcUrl: process.env.ETH_RPC_URL || 'https://eth.public-rpc.com',
    chainId: 1,
    symbol: 'ETH',
    decimals: 18,
    derivationPath: "m/44'/60'/0'/0/0"
  },
  bsc: {
    name: 'Binance Smart Chain',
    rpcUrl: process.env.BSC_RPC_URL || 'https://bsc-dataseed.binance.org',
    chainId: 56,
    symbol: 'BNB',
    decimals: 18,
    derivationPath: "m/44'/60'/0'/0/0"
  },
  polygon: {
    name: 'Polygon',
    rpcUrl: process.env.POLYGON_RPC_URL || 'https://polygon-rpc.com',
    chainId: 137,
    symbol: 'MATIC',
    decimals: 18,
    derivationPath: "m/44'/60'/0'/0/0"
  },
  solana: {
    name: 'Solana',
    rpcUrl: process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com',
    symbol: 'SOL',
    decimals: 9,
    derivationPath: "m/44'/501'/0'/0'"
  },
  tron: {
    name: 'Tron',
    rpcUrl: process.env.TRON_RPC_URL || 'https://api.trongrid.io',
    symbol: 'TRX',
    decimals: 6,
    derivationPath: "m/44'/195'/0'/0/0"
  }
};
