import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './CourseMap.css'

/** A part of the picture that links to a lesson, with a hover tooltip. */
function L({ to, title, children }: { to: string; title: string; children: ReactNode }) {
  return (
    <Link to={`/${to}`} aria-label={title}>
      <title>{title}</title>
      {children}
    </Link>
  )
}

/** One block in the chain. */
function Block({ x, n, prev, hash, fresh = false }: { x: number; n: number; prev: string; hash: string; fresh?: boolean }) {
  return (
    <L to="blocks-hashing" title={`Blocks & Hashing: block ${n} points at the hash of the block before it`}>
      <rect className={fresh ? 'block fresh' : 'block'} x={x} y={204} width={112} height={62} rx={10} />
      <text className="t" x={x + 12} y={224}>
        Block {n}
      </text>
      <text className="m dim" x={x + 12} y={241}>
        prev {prev}
      </text>
      <text className="m" x={x + 12} y={257}>
        hash {hash}
      </text>
    </L>
  )
}

/** A pending transaction in the mempool. */
function Tx({ x, to, title, label, cls = '' }: { x: number; to: string; title: string; label: string; cls?: string }) {
  return (
    <L to={to} title={title}>
      <rect className={`tx ${cls}`} x={x} y={54} width={64} height={30} rx={8} />
      <text className="m c" x={x + 32} y={73}>
        {label}
      </text>
    </L>
  )
}

/** A small rounded label that links somewhere. */
function Chip({ x, y, w, to, title, children }: { x: number; y: number; w: number; to: string; title: string; children: ReactNode }) {
  return (
    <L to={to} title={title}>
      <rect className="chip" x={x} y={y} width={w} height={26} rx={7} />
      <text className="s c" x={x + w / 2} y={y + 17}>
        {children}
      </text>
    </L>
  )
}

function Picture() {
  return (
    <svg
      className="cm"
      viewBox="0 0 760 446"
      role="img"
      aria-label="A map of the course. You hold a private key and sign a transaction. It waits in the mempool, where fees, nonces and replacements decide what gets in, while nodes gossip it to their peers. Consensus, by proof of work or proof of stake, picks who adds the next block. Each block points at the hash of the one before it and sums up its transactions in a Merkle root. Coins, tokens, batching, oracles and voting are built on top, and Ethereum runs contracts in the EVM with ABI, calldata, logs and gas."
    >
      <defs>
        <marker id="cm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className="head" />
        </marker>
      </defs>

      {/* you */}
      <rect className="card" x={16} y={24} width={152} height={106} rx={12} />
      <circle className="ink" cx={36} cy={46} r={8} />
      <path className="ink" d="M24 70q12-15 24 0" />
      <text className="t" x={58} y={56}>
        You
      </text>
      <L to="account" title="Accounts: your address comes from your key">
        <text className="s" x={28} y={88}>
          🔑 private key
        </text>
      </L>
      <L to="transactions" title="Transactions: signing and sending one">
        <text className="s" x={28} y={106}>
          ✍️ sign a tx
        </text>
      </L>
      <L to="wallets/mnemonic" title="Wallets: mnemonic & derivation">
        <text className="s" x={28} y={124}>
          📝 12 secret words
        </text>
      </L>

      <path className="arrow" d="M172 72H244" markerEnd="url(#cm-arr)" />
      <text className="xs c" x={208} y={64}>
        signed tx
      </text>

      {/* mempool */}
      <L to="transaction-inclusion" title="Transaction inclusion: from the mempool into a block">
        <rect className="pool" x={250} y={16} width={300} height={114} rx={14} />
        <text className="t" x={266} y={40}>
          Mempool
        </text>
        <text className="xs" x={340} y={40}>
          the waiting room
        </text>
      </L>
      <Tx x={262} to="blockspace" title="Blockspace: the highest fees get in first" label="fee 50" cls="hot" />
      <Tx x={332} to="transaction-inclusion/nonce" title="Nonce: transactions from one account go in order" label="nonce 7" />
      <Tx x={402} to="transaction-inclusion/replacing" title="Replacing / cancelling a stuck transaction" label="↻ bump" />
      <Tx x={472} to="blockspace" title="Blockspace: a low fee waits for a later block" label="fee 2" cls="cold" />
      <L to="blockspace" title="Blockspace: every block has limited room">
        <text className="xs" x={266} y={112}>
          room is limited, so the highest fees get in first
        </text>
      </L>

      {/* peers */}
      <path className="arrow" d="M554 72H596" markerStart="url(#cm-arr)" markerEnd="url(#cm-arr)" />
      <text className="xs c" x={575} y={64}>
        gossip
      </text>
      <L to="nodes/gossip" title="Gossip: how nodes spread transactions and blocks">
        <rect className="card" x={600} y={24} width={144} height={106} rx={12} />
        <text className="t" x={614} y={46}>
          Other nodes
        </text>
        <path className="wire" d="M630 72L672 64L716 76L700 104L650 102Z M630 72L700 104 M672 64L650 102" />
        {[
          [630, 72],
          [672, 64],
          [716, 76],
          [700, 104],
          [650, 102],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className="peer" cx={cx} cy={cy} r={6} />
        ))}
        <text className="xs c" x={672} y={124}>
          every node keeps a copy
        </text>
      </L>
      <L to="nodes/types" title="Types of nodes: full, light and archive">
        <rect className="card" x={600} y={146} width={144} height={30} rx={9} />
        <text className="s c" x={672} y={166}>
          full · light · archive
        </text>
      </L>
      <L to="operators-users" title="Operators & users: who runs the network">
        <rect className="card" x={600} y={186} width={144} height={30} rx={9} />
        <text className="s c" x={672} y={206}>
          operators & users
        </text>
      </L>

      {/* the chain */}
      <rect className="chain" x={16} y={146} width={564} height={244} rx={16} />
      <L to="what-is-blockchain" title="What is a Blockchain?">
        <text className="xs" x={30} y={166}>
          the chain · shared by everyone
        </text>
      </L>
      <path className="wire" d="M300 132V158" markerEnd="url(#cm-arr)" />
      <Chip x={200} y={160} w={118} to="consensus/proof-of-work" title="Proof of Work: race to solve a puzzle">
        ⛏️ Proof of Work
      </Chip>
      <Chip x={326} y={160} w={118} to="consensus/proof-of-stake" title="Proof of Stake: validators put money at risk">
        🪙 Proof of Stake
      </Chip>
      <L to="consensus" title="Consensus: how nodes agree on the next block">
        <text className="xs" x={502} y={185}>
          who adds the
        </text>
        <text className="xs" x={502} y={197}>
          next block?
        </text>
      </L>
      <path className="wire" d="M444 173H494V200" markerEnd="url(#cm-arr)" />

      <Block x={30} n={101} prev="9b2e…" hash="a3f1…" />
      <path className="arrow" d="M144 235H162" markerEnd="url(#cm-arr)" />
      <Block x={166} n={102} prev="a3f1…" hash="07c9…" />
      <path className="arrow" d="M280 235H298" markerEnd="url(#cm-arr)" />
      <Block x={302} n={103} prev="07c9…" hash="5e22…" />
      <path className="arrow" d="M416 235H434" markerEnd="url(#cm-arr)" />
      <Block x={438} n={104} prev="5e22…" hash="d41b…" fresh />

      {/* merkle tree of block 103 */}
      <L to="advanced-topics/merkle-trees" title="Merkle Trees: every transaction summed up in one hash">
        <path className="tree" d="M358 266V286 M358 286L334 310 M358 286L382 310 M334 310L322 334 M334 310L346 334 M382 310L370 334 M382 310L394 334" />
        <circle className="node-dot root" cx={358} cy={288} r={6} />
        <circle className="node-dot" cx={334} cy={311} r={5} />
        <circle className="node-dot" cx={382} cy={311} r={5} />
        {[322, 346, 370, 394].map((x) => (
          <rect key={x} className="leaf" x={x - 9} y={333} width={18} height={14} rx={3} />
        ))}
        <text className="xs c" x={358} y={366}>
          Merkle root of its txs
        </text>
      </L>

      {/* money and scaling */}
      <Chip x={30} y={286} w={112} to="cryptocurrency/native-currency-tokens" title="Native currency: the chain's own coin">
        ◎ native coin
      </Chip>
      <Chip x={148} y={286} w={86} to="cryptocurrency/tokens" title="Tokens: assets built on top of the chain">
        🪙 tokens
      </Chip>
      <Chip x={30} y={320} w={92} to="advanced-topics/batching/basic" title="Batching: many transactions in one">
        📦 batching
      </Chip>
      <Chip x={128} y={320} w={130} to="advanced-topics/incremental-merkle-tree" title="Incremental Merkle Tree">
        🌱 incremental tree
      </Chip>
      <L to="cryptocurrency" title="Cryptocurrency">
        <text className="xs" x={30} y={366}>
          coins, tokens & scaling tricks
        </text>
      </L>

      {/* apps on top */}
      <Chip x={430} y={286} w={136} to="oracles" title="Oracles: bringing outside data on-chain">
        🔮 oracle: real data
      </Chip>
      <Chip x={430} y={320} w={136} to="voting" title="Voting: an on-chain vote you can run">
        🗳️ on-chain voting
      </Chip>
      <text className="xs" x={430} y={366}>
        apps built on top
      </text>

      {/* ethereum */}
      <path className="wire" d="M552 235C580 235 578 262 596 262" markerEnd="url(#cm-arr)" />
      <L to="ethereum/introduction" title="Ethereum: Solidity running on the EVM">
        <rect className="evm" x={600} y={232} width={144} height={158} rx={12} />
        <text className="t" x={614} y={254}>
          Ethereum EVM
        </text>
      </L>
      <L to="ethereum/transactions/abi" title="ABI: how a function call is described">
        <text className="m ink-t" x={614} y={278}>
          transfer(to, 5)
        </text>
      </L>
      <L to="ethereum/transactions/calldata" title="Calldata: the bytes a transaction sends">
        <text className="m ink-t" x={614} y={298}>
          0xa9059cbb…
        </text>
      </L>
      <L to="ethereum/transactions/logs" title="Logs: events a contract emits">
        <text className="m ink-t" x={614} y={318}>
          emit Transfer()
        </text>
      </L>
      <L to="ethereum/transactions/gas" title="Gas: what every step of a contract costs">
        <text className="m ink-t" x={614} y={338}>
          gas used 51,234
        </text>
      </L>
      <L to="ethereum/transactions/gas-price" title="Gas price: base fee + tip (EIP-1559)">
        <text className="m ink-t" x={614} y={358}>
          base fee + tip
        </text>
      </L>
      <L to="ethereum/transactions" title="Ethereum transactions">
        <text className="xs" x={614} y={378}>
          real Solidity, in-browser
        </text>
      </L>

      {/* around it all */}
      <L to="what-is-blockchain" title="What is a Blockchain? Start here">
        <text className="s ink-t" x={30} y={420}>
          📖 What is a blockchain?
        </text>
      </L>
      <L to="wallets/hot-cold" title="Hot vs cold wallets">
        <text className="s ink-t" x={210} y={420}>
          🔥 hot / ❄️ cold wallets
        </text>
      </L>
      <L to="wallets" title="Wallets">
        <text className="s ink-t" x={390} y={420}>
          👛 wallets
        </text>
      </L>
      <text className="xs" x={744} y={420} textAnchor="end">
        free · runs in your browser
      </text>
    </svg>
  )
}

type Panel = { title: string; icon: string; color: string; text: string; links: [string, string][] }

const PANELS: Panel[] = [
  {
    title: 'Why and how',
    icon: '📖',
    color: '#38bdf8',
    text: 'A shared record nobody can quietly edit: blocks chained together by hashes.',
    links: [
      ['What is a blockchain?', 'what-is-blockchain'],
      ['Blocks & hashing', 'blocks-hashing'],
    ],
  },
  {
    title: 'Accounts & money',
    icon: '🔑',
    color: '#f59e0b',
    text: 'Keys prove who you are, transactions move value, coins and tokens are what moves.',
    links: [
      ['Accounts', 'account'],
      ['Transactions', 'transactions'],
      ['Native currency', 'cryptocurrency/native-currency-tokens'],
      ['Tokens', 'cryptocurrency/tokens'],
    ],
  },
  {
    title: 'The network',
    icon: '🌐',
    color: '#4ade80',
    text: 'Thousands of computers, each keeping a copy, passing news to their peers.',
    links: [
      ['Types of nodes', 'nodes/types'],
      ['Gossip', 'nodes/gossip'],
      ['Operators & users', 'operators-users'],
    ],
  },
  {
    title: 'Agreeing',
    icon: '⛏️',
    color: '#a78bfa',
    text: 'With no one in charge, who gets to add the next block, and why be honest?',
    links: [
      ['Consensus', 'consensus'],
      ['Proof of Work', 'consensus/proof-of-work'],
      ['Proof of Stake', 'consensus/proof-of-stake'],
    ],
  },
  {
    title: 'Getting included',
    icon: '⏳',
    color: '#f87171',
    text: 'Blocks have limited room. Fees, nonces and replacements decide what gets in.',
    links: [
      ['Blockspace', 'blockspace'],
      ['Inclusion', 'transaction-inclusion'],
      ['Nonce', 'transaction-inclusion/nonce'],
      ['Replacing', 'transaction-inclusion/replacing'],
    ],
  },
  {
    title: 'Wallets',
    icon: '👛',
    color: '#f59e0b',
    text: 'Twelve words that rebuild every key, and where to keep them safe.',
    links: [
      ['Wallets', 'wallets'],
      ['Mnemonic', 'wallets/mnemonic'],
      ['Hot vs cold', 'wallets/hot-cold'],
    ],
  },
  {
    title: 'Proofs & scaling',
    icon: '🌳',
    color: '#4ade80',
    text: 'Prove one transaction is in a block, and pack many into one.',
    links: [
      ['Merkle trees', 'advanced-topics/merkle-trees'],
      ['Incremental tree', 'advanced-topics/incremental-merkle-tree'],
      ['Batching', 'advanced-topics/batching/basic'],
    ],
  },
  {
    title: 'Apps on top',
    icon: '🗳️',
    color: '#38bdf8',
    text: 'Bring real-world data on-chain, and run a vote anyone can check.',
    links: [
      ['Oracles', 'oracles'],
      ['Voting', 'voting'],
    ],
  },
  {
    title: 'Ethereum',
    icon: 'Ξ',
    color: '#a78bfa',
    text: 'Real Solidity on an in-browser EVM: what a call looks like, byte by byte.',
    links: [
      ['Introduction', 'ethereum/introduction'],
      ['ABI', 'ethereum/transactions/abi'],
      ['Calldata', 'ethereum/transactions/calldata'],
      ['Logs', 'ethereum/transactions/logs'],
      ['Gas', 'ethereum/transactions/gas'],
      ['Gas price', 'ethereum/transactions/gas-price'],
    ],
  },
]

/** "The whole course on one page": a clickable picture plus a card per part of the course. */
export function CourseMap() {
  return (
    <figure className="course-map">
      <figcaption className="course-map-head">
        <span className="course-map-eyebrow">The whole course on one page</span>
        <strong>
          Blockchains, <span className="course-map-grad">explained visually</span>
        </strong>
        <span className="course-map-hint">Click any part to jump to its lesson.</span>
      </figcaption>
      <div className="course-map-scroll">
        <Picture />
      </div>
      <div className="cm-panels">
        {PANELS.map((p, i) => (
          <section key={p.title} className="cm-panel" style={{ '--c': p.color } as CSSProperties}>
            <div className="cm-panel-head">
              <span className="cm-num">{i + 1}</span>
              <span className="cm-icon" aria-hidden="true">
                {p.icon}
              </span>
              <h3>{p.title}</h3>
            </div>
            <p>{p.text}</p>
            <div className="cm-links">
              {p.links.map(([label, to]) => (
                <Link key={to} to={`/${to}`}>
                  {label}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </figure>
  )
}
