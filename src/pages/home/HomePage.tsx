import { Link } from 'react-router-dom'
import { navConfig, type NavItem } from '../../config/navigation'
import { getRouteSeo } from '../../config/seo'
import { HomeInfographic } from './HomeInfographic'

function LessonList({ items }: { items: NavItem[] }) {
  return (
    <ul className="home-lessons">
      {items
        .filter((item) => item.path !== '')
        .map((item) => {
          const seo = getRouteSeo(item.path)
          return (
            <li key={item.path}>
              {seo ? <Link to={`/${item.path}`}>{item.label}</Link> : <strong>{item.label}</strong>}
              {seo && <span className="home-lesson-summary">{seo.description}</span>}
              {item.children && <LessonList items={item.children} />}
            </li>
          )
        })}
    </ul>
  )
}

export function HomePage() {
  return (
    <div className="page">
      <h1>Interactive Blockchain Learning</h1>
      <p className="lead">
        Learn how blockchains work through interactive explanations and hands on
        demos.
      </p>
      <HomeInfographic />
      <p>
        This is a free, self-paced course that explains blockchain technology from
        first principles. Instead of only reading about it, you build a chain of
        hashed blocks, sign messages with a private key, grow a Merkle tree, race to
        solve a proof of work puzzle, and watch transactions compete for blockspace.
        Later lessons compile real Solidity in your browser and run it on an
        in-browser Ethereum Virtual Machine to show calldata, logs and gas costs.
      </p>
      <p>
        Start with <Link to="/what-is-blockchain">What is a Blockchain?</Link> and
        follow the lessons in order, or jump straight to any topic below.
      </p>

      {navConfig.map((category) => (
        <section key={category.label}>
          <h2>{category.label}</h2>
          <LessonList items={category.items} />
        </section>
      ))}
    </div>
  )
}
