import { lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Seo } from './components/Seo'

// Each page is its own chunk so visitors only download the lesson they open.
const HomePage = lazy(() => import('./pages/home/HomePage').then((m) => ({ default: m.HomePage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))
const WhatIsBlockchainPage = lazy(() => import('./pages/what-is-blockchain/WhatIsBlockchainPage').then((m) => ({ default: m.WhatIsBlockchainPage })))
const BlocksHashingPage = lazy(() => import('./pages/blocks-hashing/BlocksHashingPage').then((m) => ({ default: m.BlocksHashingPage })))
const MerkleTreesPage = lazy(() => import('./pages/merkle-trees/MerkleTreesPage').then((m) => ({ default: m.MerkleTreesPage })))
const IncrementalMerkleTreePage = lazy(() => import('./pages/merkle-trees/IncrementalMerkleTreePage').then((m) => ({ default: m.IncrementalMerkleTreePage })))
const BatchingPage = lazy(() => import('./pages/batching/BatchingPage').then((m) => ({ default: m.BatchingPage })))
const BasicBatchingPage = lazy(() => import('./pages/batching/BasicBatchingPage').then((m) => ({ default: m.BasicBatchingPage })))
const TransactionsPage = lazy(() => import('./pages/transactions/TransactionsPage').then((m) => ({ default: m.TransactionsPage })))
const AccountPage = lazy(() => import('./pages/account/AccountPage').then((m) => ({ default: m.AccountPage })))
const WalletsPage = lazy(() => import('./pages/wallets/WalletsPage').then((m) => ({ default: m.WalletsPage })))
const WalletsMnemonicPage = lazy(() => import('./pages/wallets/WalletsMnemonicPage').then((m) => ({ default: m.WalletsMnemonicPage })))
const WalletsHotColdPage = lazy(() => import('./pages/wallets/WalletsHotColdPage').then((m) => ({ default: m.WalletsHotColdPage })))
const OperatorsUsersPage = lazy(() => import('./pages/operators-users/OperatorsUsersPage').then((m) => ({ default: m.OperatorsUsersPage })))
const CryptocurrencyPage = lazy(() => import('./pages/cryptocurrency/CryptocurrencyPage').then((m) => ({ default: m.CryptocurrencyPage })))
const TokensPage = lazy(() => import('./pages/cryptocurrency/TokensPage').then((m) => ({ default: m.TokensPage })))
const NativeCurrencyTokensPage = lazy(() => import('./pages/cryptocurrency/NativeCurrencyTokensPage').then((m) => ({ default: m.NativeCurrencyTokensPage })))
const NodesPage = lazy(() => import('./pages/nodes/NodesPage').then((m) => ({ default: m.NodesPage })))
const NodesGossipPage = lazy(() => import('./pages/nodes/NodesGossipPage').then((m) => ({ default: m.NodesGossipPage })))
const NodesTypesPage = lazy(() => import('./pages/nodes/NodesTypesPage').then((m) => ({ default: m.NodesTypesPage })))
const ConsensusPage = lazy(() => import('./pages/consensus/ConsensusPage').then((m) => ({ default: m.ConsensusPage })))
const ConsensusProofOfWorkPage = lazy(() => import('./pages/consensus/ConsensusProofOfWorkPage').then((m) => ({ default: m.ConsensusProofOfWorkPage })))
const ConsensusProofOfStakePage = lazy(() => import('./pages/consensus/ConsensusProofOfStakePage').then((m) => ({ default: m.ConsensusProofOfStakePage })))
const OraclesPage = lazy(() => import('./pages/oracles/OraclesPage').then((m) => ({ default: m.OraclesPage })))
const VotingPage = lazy(() => import('./pages/voting/VotingPage').then((m) => ({ default: m.VotingPage })))
const BlockspacePage = lazy(() => import('./pages/blockspace/BlockspacePage').then((m) => ({ default: m.BlockspacePage })))
const TransactionInclusionPage = lazy(() => import('./pages/transaction-inclusion/TransactionInclusionPage').then((m) => ({ default: m.TransactionInclusionPage })))
const TransactionInclusionNoncePage = lazy(() => import('./pages/transaction-inclusion/TransactionInclusionNoncePage').then((m) => ({ default: m.TransactionInclusionNoncePage })))
const TransactionInclusionReplacingPage = lazy(() => import('./pages/transaction-inclusion/TransactionInclusionReplacingPage').then((m) => ({ default: m.TransactionInclusionReplacingPage })))
const EthereumIntroductionPage = lazy(() => import('./pages/ethereum/EthereumIntroductionPage').then((m) => ({ default: m.EthereumIntroductionPage })))
const EthereumTransactionsPage = lazy(() => import('./pages/ethereum/EthereumTransactionsPage').then((m) => ({ default: m.EthereumTransactionsPage })))
const EthereumTransactionsAbiPage = lazy(() => import('./pages/ethereum/EthereumTransactionsAbiPage').then((m) => ({ default: m.EthereumTransactionsAbiPage })))
const EthereumTransactionsCalldataPage = lazy(() => import('./pages/ethereum/EthereumTransactionsCalldataPage').then((m) => ({ default: m.EthereumTransactionsCalldataPage })))
const EthereumTransactionsLogsPage = lazy(() => import('./pages/ethereum/EthereumTransactionsLogsPage').then((m) => ({ default: m.EthereumTransactionsLogsPage })))
const EthereumTransactionsGasPage = lazy(() => import('./pages/ethereum/EthereumTransactionsGasPage').then((m) => ({ default: m.EthereumTransactionsGasPage })))
const EthereumTransactionsGasPricePage = lazy(() => import('./pages/ethereum/EthereumTransactionsGasPricePage').then((m) => ({ default: m.EthereumTransactionsGasPricePage })))

function App() {
  return (
    <BrowserRouter>
      <Seo />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="what-is-blockchain" element={<WhatIsBlockchainPage />} />
          <Route path="blocks-hashing" element={<BlocksHashingPage />} />
          <Route path="advanced-topics" element={<Navigate to="/advanced-topics/merkle-trees" replace />} />
          <Route path="advanced-topics/merkle-trees" element={<MerkleTreesPage />} />
          <Route path="advanced-topics/incremental-merkle-tree" element={<IncrementalMerkleTreePage />} />
          <Route path="advanced-topics/batching" element={<BatchingPage />} />
          <Route path="advanced-topics/batching/basic" element={<BasicBatchingPage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="wallets" element={<WalletsPage />} />
          <Route path="wallets/mnemonic" element={<WalletsMnemonicPage />} />
          <Route path="wallets/hot-cold" element={<WalletsHotColdPage />} />
          <Route path="operators-users" element={<OperatorsUsersPage />} />
          <Route path="cryptocurrency" element={<CryptocurrencyPage />} />
          <Route path="cryptocurrency/tokens" element={<TokensPage />} />
          <Route path="cryptocurrency/native-currency-tokens" element={<NativeCurrencyTokensPage />} />
          <Route path="nodes" element={<NodesPage />} />
          <Route path="nodes/types" element={<NodesTypesPage />} />
          <Route path="nodes/gossip" element={<NodesGossipPage />} />
          <Route path="consensus" element={<ConsensusPage />} />
          <Route path="consensus/proof-of-work" element={<ConsensusProofOfWorkPage />} />
          <Route path="consensus/proof-of-stake" element={<ConsensusProofOfStakePage />} />
          <Route path="oracles" element={<OraclesPage />} />
          <Route path="voting" element={<VotingPage />} />
          <Route path="blockspace" element={<BlockspacePage />} />
          <Route path="transaction-inclusion" element={<TransactionInclusionPage />} />
          <Route path="transaction-inclusion/nonce" element={<TransactionInclusionNoncePage />} />
          <Route path="transaction-inclusion/replacing" element={<TransactionInclusionReplacingPage />} />
          <Route path="ethereum" element={<Navigate to="/ethereum/introduction" replace />} />
          <Route path="ethereum/introduction" element={<EthereumIntroductionPage />} />
          <Route path="ethereum/transactions" element={<EthereumTransactionsPage />} />
          <Route path="ethereum/transactions/abi" element={<EthereumTransactionsAbiPage />} />
          <Route path="ethereum/transactions/calldata" element={<EthereumTransactionsCalldataPage />} />
          <Route path="ethereum/transactions/logs" element={<EthereumTransactionsLogsPage />} />
          <Route path="ethereum/transactions/gas" element={<EthereumTransactionsGasPage />} />
          <Route path="ethereum/transactions/gas-price" element={<EthereumTransactionsGasPricePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
