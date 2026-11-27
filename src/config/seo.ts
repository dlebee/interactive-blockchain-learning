/**
 * Per-route SEO metadata.
 *
 * Used in two places:
 *  - at runtime by <Seo /> to update <title>, meta tags, canonical and JSON-LD on navigation
 *  - at build time by the `seoPrerender` Vite plugin to write one static HTML file per route
 *    (so crawlers and link previews see the right tags without running JS) plus sitemap.xml
 *
 * Keep this file free of browser or React imports: vite.config.ts imports it in Node.
 */

export const SITE_URL = 'https://interactive-blockchain-learning.vercel.app'
export const SITE_NAME = 'Interactive Blockchain Learning'
export const SITE_DESCRIPTION =
  'Learn how blockchains work with free, interactive explanations and hands-on demos: hashing, Merkle trees, consensus, wallets, gas, and Ethereum smart contracts.'

export interface RouteSeo {
  /** Route path without leading slash ('' is the home page). */
  path: string
  /** <title>, kept under ~60 characters. The site name is appended automatically. */
  title: string
  /** Meta description, ~120–160 characters. */
  description: string
  /** Visible page heading, used for breadcrumbs. */
  heading: string
  keywords: string[]
  /** Parent route path, for breadcrumbs. */
  parent?: string
  /** Sitemap priority (0–1). */
  priority?: number
}

export const routesSeo: RouteSeo[] = [
  {
    path: '',
    heading: 'Interactive Blockchain Learning',
    title: 'Learn Blockchain Interactively: Free Hands-On Course',
    description: SITE_DESCRIPTION,
    keywords: ['learn blockchain', 'blockchain tutorial', 'interactive blockchain demo', 'how blockchain works', 'ethereum tutorial'],
    priority: 1,
  },
  {
    path: 'what-is-blockchain',
    heading: 'What is a Blockchain?',
    title: 'What Is a Blockchain? A Simple, Interactive Explanation',
    description:
      'What is a blockchain? A beginner-friendly explanation of a shared ledger made of linked blocks, and why tampering with an old block breaks the chain.',
    keywords: ['what is a blockchain', 'blockchain explained', 'blockchain for beginners', 'distributed ledger'],
    priority: 0.9,
  },
  {
    path: 'blocks-hashing',
    heading: 'Blocks & Hashing',
    title: 'Blocks & Hashing: How Blocks Are Chained Together',
    description:
      'See how hashing links blocks into a chain. Build your own chain, edit an old block, and watch every following hash break in this interactive demo.',
    keywords: ['block hash', 'hashing', 'previous block hash', 'blockchain hashing demo', 'sha256 blockchain'],
    priority: 0.9,
  },
  {
    path: 'transactions',
    heading: 'How Blocks Translate to Transactions',
    title: 'How Blocks Translate to Transactions',
    description:
      'Why do blockchains group transactions into blocks? Step through an interactive example of how transactions are collected, ordered, and recorded in blocks.',
    keywords: ['blockchain transactions', 'blocks and transactions', 'transaction ordering'],
    priority: 0.8,
  },
  {
    path: 'account',
    heading: 'Accounts',
    title: 'Blockchain Accounts: Public & Private Keys Explained',
    description:
      'How blockchains identify ownership with asymmetric cryptography. Sign and verify messages with private and public keys in an interactive demo.',
    keywords: ['blockchain account', 'private key', 'public key', 'asymmetric cryptography', 'digital signature'],
    priority: 0.8,
  },
  {
    path: 'operators-users',
    heading: 'The Roles of Participants in Blockchain',
    title: 'Operators vs Users: Who Runs a Blockchain?',
    description:
      'Blockchain participants are operators who run the P2P infrastructure and users who send transactions. Learn each role and the incentives that connect them.',
    keywords: ['blockchain operators', 'blockchain users', 'node operators', 'blockchain participants'],
    priority: 0.7,
  },
  {
    path: 'cryptocurrency',
    heading: 'What is Cryptocurrency?',
    title: 'What Is Cryptocurrency? Incentives Behind Blockchains',
    description:
      'Why blockchains need a native cryptocurrency: block rewards and fees pay operators to keep the network running. Explore the incentive loop interactively.',
    keywords: ['what is cryptocurrency', 'cryptocurrency explained', 'block reward', 'transaction fees'],
    priority: 0.8,
  },
  {
    path: 'cryptocurrency/native-currency-tokens',
    parent: 'cryptocurrency',
    heading: 'Native Currency',
    title: 'Native Currency: ETH, SOL, DOT and Block Rewards',
    description:
      'The native currency is built into the protocol and pays for fees and block rewards. Learn why it keeps a blockchain incentivized, with ETH, SOL and DOT examples.',
    keywords: ['native currency', 'native token', 'ETH', 'gas token', 'block rewards'],
    priority: 0.6,
  },
  {
    path: 'cryptocurrency/tokens',
    parent: 'cryptocurrency',
    heading: 'Tokens',
    title: 'Tokens vs Native Currency: How Blockchain Tokens Work',
    description:
      'Tokens are assets defined on top of a blockchain, like stablecoins and governance tokens. Learn how they differ from the native currency and how they are implemented.',
    keywords: ['crypto tokens', 'ERC-20', 'stablecoin', 'token vs coin', 'governance token'],
    priority: 0.7,
  },
  {
    path: 'nodes',
    heading: 'Nodes: The Software Behind Operators',
    title: 'Blockchain Nodes: The P2P Network Explained',
    description:
      'What blockchain nodes do: keep a copy of the chain, gossip transactions and blocks over a P2P mesh, and authenticate messages. Visualized step by step.',
    keywords: ['blockchain node', 'p2p network', 'peer to peer', 'node software'],
    priority: 0.8,
  },
  {
    path: 'nodes/types',
    parent: 'nodes',
    heading: 'Types of Nodes',
    title: 'Types of Blockchain Nodes: Full, Archive, RPC & More',
    description:
      'Full nodes, archive nodes, validators and RPC nodes: why different node types exist, who runs them, and when to run your own RPC node or use a provider.',
    keywords: ['types of nodes', 'full node', 'archive node', 'RPC node', 'node provider'],
    priority: 0.7,
  },
  {
    path: 'nodes/gossip',
    parent: 'nodes',
    heading: 'Gossip',
    title: 'Gossip Protocol: How Messages Spread in a P2P Network',
    description:
      'How blockchain messages travel the P2P network: in-peers, out-peers, network delay (delta), and delivery between nodes that are not directly connected.',
    keywords: ['gossip protocol', 'p2p gossip', 'network propagation', 'blockchain networking'],
    priority: 0.6,
  },
  {
    path: 'consensus',
    heading: 'Consensus',
    title: 'Blockchain Consensus: How Nodes Agree on Blocks',
    description:
      'How do nodes agree on which blocks belong to the chain? Explore slots, block time, forks and the longest-chain rule with interactive consensus demos.',
    keywords: ['blockchain consensus', 'consensus mechanism', 'longest chain rule', 'forks', 'block time'],
    priority: 0.9,
  },
  {
    path: 'consensus/proof-of-work',
    parent: 'consensus',
    heading: 'Proof of Work',
    title: 'Proof of Work Explained: Mining & Difficulty Demo',
    description:
      'Proof of Work explained: miners race to solve a hash puzzle that is hard to solve but easy to verify. Try the puzzle and adjust the difficulty yourself.',
    keywords: ['proof of work', 'PoW', 'mining', 'mining difficulty', 'hash puzzle', 'bitcoin mining'],
    priority: 0.8,
  },
  {
    path: 'consensus/proof-of-stake',
    parent: 'consensus',
    heading: 'Proof of Stake',
    title: 'Proof of Stake Explained: Staking, Slashing & Finality',
    description:
      'Proof of Stake explained: validators stake collateral, get elected to propose blocks, are slashed for misbehavior, and vote to finalize. Ethereum and NPoS demos.',
    keywords: ['proof of stake', 'PoS', 'staking', 'slashing', 'validators', 'finality', 'Casper FFG'],
    priority: 0.8,
  },
  {
    path: 'blockspace',
    heading: 'Blockspace',
    title: 'Blockspace: Why Blocks Have Size & Time Limits',
    description:
      'Blockspace is how protocols cap block size, compute and time so blocks propagate on schedule. Learn why blockspace is scarce and how chains limit it.',
    keywords: ['blockspace', 'block size limit', 'block gas limit', 'scalability'],
    priority: 0.7,
  },
  {
    path: 'transaction-inclusion',
    heading: 'Transaction Inclusion',
    title: 'Transaction Inclusion: Mempool, Fees & Priority',
    description:
      'How does a transaction get into a block? Learn how the mempool fills up and how fixed versus competitive fee models decide what gets included first.',
    keywords: ['mempool', 'transaction inclusion', 'transaction fees', 'fee market', 'priority fee'],
    priority: 0.8,
  },
  {
    path: 'transaction-inclusion/nonce',
    parent: 'transaction-inclusion',
    heading: 'Nonce',
    title: 'Transaction Nonce Explained: Ordering & Stuck Transactions',
    description:
      'A nonce is a per-account counter that orders transactions. See why nodes need it, and what happens when a nonce is skipped, in interactive demos.',
    keywords: ['transaction nonce', 'ethereum nonce', 'stuck transaction', 'nonce gap', 'replay protection'],
    priority: 0.7,
  },
  {
    path: 'transaction-inclusion/replacing',
    parent: 'transaction-inclusion',
    heading: 'Replacing and cancelling',
    title: 'Replace or Cancel a Pending Transaction (Same Nonce)',
    description:
      'How to speed up or cancel a pending transaction: resubmit with the same nonce and a higher fee. See how replace and cancel work in an interactive demo.',
    keywords: ['cancel transaction', 'speed up transaction', 'replace transaction', 'same nonce', 'pending transaction'],
    priority: 0.7,
  },
  {
    path: 'wallets',
    heading: 'Wallets',
    title: 'Crypto Wallets Explained: How Wallets Talk to Nodes',
    description:
      'What a crypto wallet really does: manage keys, sign transactions and talk to nodes for you. Includes how blind signing can trick you into approving a transaction.',
    keywords: ['crypto wallet', 'wallet explained', 'blind signing', 'browser extension wallet'],
    priority: 0.8,
  },
  {
    path: 'wallets/mnemonic',
    parent: 'wallets',
    heading: 'Mnemonic and derivation path',
    title: 'Seed Phrase & Derivation Path Explained (BIP39/BIP44)',
    description:
      'How a 12 or 24 word mnemonic (seed phrase) derives private keys through a derivation path, and why it is the most important thing to keep safe.',
    keywords: ['seed phrase', 'mnemonic', 'recovery phrase', 'derivation path', 'BIP39', 'BIP44', 'HD wallet'],
    priority: 0.7,
  },
  {
    path: 'wallets/hot-cold',
    parent: 'wallets',
    heading: 'Hot vs cold wallets',
    title: 'Hot vs Cold Wallets: Convenience vs Security',
    description:
      'Hot wallets stay online for convenience; cold wallets stay offline for security. Compare the risks, from malware to key leaks, and how cold signing works.',
    keywords: ['hot wallet', 'cold wallet', 'hardware wallet', 'cold storage', 'wallet security'],
    priority: 0.7,
  },
  {
    path: 'advanced-topics/merkle-trees',
    heading: 'Merkle Trees',
    title: 'Merkle Trees & Merkle Proofs: Interactive Demo',
    description:
      'Build a Merkle tree leaf by leaf and generate Merkle proofs. Learn how blockchains verify data belongs to a set without downloading the whole set.',
    keywords: ['merkle tree', 'merkle proof', 'merkle root', 'hash tree'],
    priority: 0.8,
  },
  {
    path: 'advanced-topics/incremental-merkle-tree',
    parent: 'advanced-topics/merkle-trees',
    heading: 'Incremental Merkle Tree',
    title: 'Incremental Merkle Trees: On-Chain Proofs & Root History',
    description:
      'Incremental Merkle trees start filled with zeros and grow as leaves are added on chain. See how root history lets users prove membership against older roots.',
    keywords: ['incremental merkle tree', 'sparse merkle tree', 'root history', 'on-chain merkle tree'],
    priority: 0.6,
  },
  {
    path: 'advanced-topics/batching',
    heading: 'Batching',
    title: 'Batching in Blockchains & Layer 2s',
    description:
      'Batching groups many operations into one to amortize cost and scale verification. Learn what batching does and does not guarantee in blockchains and L2s.',
    keywords: ['transaction batching', 'layer 2', 'rollups', 'amortize gas'],
    priority: 0.6,
  },
  {
    path: 'advanced-topics/batching/basic',
    parent: 'advanced-topics/batching',
    heading: 'Basic Batching',
    title: 'Batching Gas Savings: Live EVM Simulation',
    description:
      'Compile a price feed contract in your browser and simulate gas for batched updates. See how batching saves the 21,000 base gas per transaction.',
    keywords: ['batch transactions gas', 'gas savings', 'evm simulation', 'solidity batching'],
    priority: 0.6,
  },
  {
    path: 'oracles',
    heading: 'Oracles',
    title: 'Blockchain Oracles: Bringing Off-Chain Data On-Chain',
    description:
      'Blockchains cannot fetch external data on their own. Learn how oracles bring prices, events and API data on chain for DeFi, insurance and prediction markets.',
    keywords: ['blockchain oracle', 'price feed', 'oracle problem', 'off-chain data', 'chainlink'],
    priority: 0.7,
  },
  {
    path: 'voting',
    heading: 'Multi participant voting',
    title: 'On-Chain Voting: Signatures, BLS, Bitfields & ZK Gas Costs',
    description:
      'Compare on-chain multi-party voting designs, from individual votes to aggregated signatures, BLS, bitfields and Groth16, with gas simulated in your browser.',
    keywords: ['on-chain voting', 'BLS signatures', 'signature aggregation', 'groth16', 'censorship resistance'],
    priority: 0.6,
  },
  {
    path: 'ethereum/introduction',
    heading: 'Ethereum Introduction',
    title: 'Ethereum Introduction: History, EVM & Smart Contracts',
    description:
      'A short history of Ethereum: how Vitalik Buterin introduced it, the idea behind the Ethereum Virtual Machine (EVM), and why it popularized smart contracts.',
    keywords: ['ethereum', 'what is ethereum', 'EVM', 'ethereum virtual machine', 'smart contracts', 'ethereum history'],
    priority: 0.9,
  },
  {
    path: 'ethereum/transactions',
    heading: 'Ethereum Transactions',
    title: 'Ethereum Transactions: Fields, Types & How They Work',
    description:
      'The fields every Ethereum transaction has, and the three common kinds: sending ETH, calling a contract and deploying a contract. Includes signing and broadcasting.',
    keywords: ['ethereum transaction', 'transaction fields', 'contract deployment', 'transaction types', 'EIP-2718'],
    priority: 0.8,
  },
  {
    path: 'ethereum/transactions/abi',
    parent: 'ethereum/transactions',
    heading: 'ABI',
    title: 'Ethereum ABI Explained: Solidity Contract Interface',
    description:
      'The ABI is the JSON interface of a Solidity contract: functions, events, errors and types. Compile Solidity in your browser and inspect the generated ABI.',
    keywords: ['ethereum ABI', 'solidity ABI', 'application binary interface', 'ABI JSON'],
    priority: 0.7,
  },
  {
    path: 'ethereum/transactions/calldata',
    parent: 'ethereum/transactions',
    heading: 'Calldata',
    title: 'Ethereum Calldata Explained: Function Selectors & Encoding',
    description:
      'Calldata is the data field of a contract call. Learn how the 4-byte function selector and ABI-encoded arguments are built, with an interactive encoder.',
    keywords: ['calldata', 'function selector', 'abi encoding', 'ethereum transaction data'],
    priority: 0.7,
  },
  {
    path: 'ethereum/transactions/logs',
    parent: 'ethereum/transactions',
    heading: 'Logs',
    title: 'Ethereum Logs & Events: Topics, Data and Receipts',
    description:
      'How Solidity events become logs on the transaction receipt: address, topics and data. See ERC-20 Transfer events and who relies on logs.',
    keywords: ['ethereum logs', 'solidity events', 'event topics', 'transaction receipt', 'ERC-20 Transfer event'],
    priority: 0.7,
  },
  {
    path: 'ethereum/transactions/gas',
    parent: 'ethereum/transactions',
    heading: 'Gas',
    title: 'Ethereum Gas Explained: Opcodes, Gas Limit & Costs',
    description:
      'Gas is the unit of computational work on the EVM. See how every opcode has a cost, how the gas limit caps execution, and trace gas through a contract call.',
    keywords: ['ethereum gas', 'gas limit', 'opcode gas cost', 'EVM gas', 'out of gas'],
    priority: 0.8,
  },
  {
    path: 'ethereum/transactions/gas-price',
    parent: 'ethereum/transactions',
    heading: 'Gas Price',
    title: 'Gas Price & EIP-1559: Base Fee and Priority Fee',
    description:
      'How gas price works on Ethereum: legacy gasPrice versus EIP-1559 type 2 transactions with a dynamic base fee and priority fee. Simulate the base fee.',
    keywords: ['gas price', 'EIP-1559', 'base fee', 'priority fee', 'maxFeePerGas', 'type 2 transaction'],
    priority: 0.8,
  },
]

/** Routes that only redirect; kept out of the sitemap. */
export const redirectRoutes: Record<string, string> = {
  'advanced-topics': 'advanced-topics/merkle-trees',
  ethereum: 'ethereum/introduction',
}

const byPath = new Map(routesSeo.map((r) => [r.path, r]))

export function normalizePath(pathname: string): string {
  return pathname.replace(/^\/+|\/+$/g, '')
}

export function getRouteSeo(pathname: string): RouteSeo | undefined {
  return byPath.get(normalizePath(pathname))
}

export function canonicalUrl(path: string): string {
  return path ? `${SITE_URL}/${path}` : `${SITE_URL}/`
}

export function fullTitle(route: RouteSeo): string {
  return `${route.title} | ${SITE_NAME}`
}

/** Breadcrumb trail from home to this route. */
export function breadcrumbs(route: RouteSeo): RouteSeo[] {
  const trail: RouteSeo[] = []
  let current: RouteSeo | undefined = route
  while (current) {
    trail.unshift(current)
    current = current.parent !== undefined ? byPath.get(current.parent) : undefined
  }
  const home = byPath.get('')
  if (home && route.path !== '') trail.unshift(home)
  return trail
}

/** schema.org JSON-LD for a route. */
export function structuredData(route: RouteSeo): object[] {
  const url = canonicalUrl(route.path)
  const graph: object[] = []
  if (route.path === '') {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
    })
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      url,
      isAccessibleForFree: true,
      inLanguage: 'en',
      provider: { '@type': 'Organization', name: SITE_NAME, sameAs: SITE_URL },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT3H' },
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', category: 'Free' },
    })
    return graph
  }
  graph.push({
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: route.heading,
    headline: route.title,
    description: route.description,
    url,
    inLanguage: 'en',
    isAccessibleForFree: true,
    learningResourceType: 'Interactive tutorial',
    keywords: route.keywords.join(', '),
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}/` },
  })
  graph.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs(route).map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.path === '' ? 'Home' : r.heading,
      item: canonicalUrl(r.path),
    })),
  })
  return graph
}
