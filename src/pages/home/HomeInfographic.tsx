import type { MouseEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import infographic from '../../assets/blockchain-explained.svg?raw'

/**
 * The intro infographic, inlined so each panel and topic is a real link.
 * Clicks on internal links are routed through React Router instead of a full page load.
 */
export function HomeInfographic() {
  const navigate = useNavigate()

  function handleClick(e: MouseEvent<HTMLDivElement>) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const link = (e.target as Element).closest('a')
    const href = link?.getAttribute('href')
    if (!href?.startsWith('/')) return
    e.preventDefault()
    navigate(href)
  }

  return (
    // Keyboard users activate the inner <a> elements directly; this only intercepts their clicks.
    <div className="home-hero" onClick={handleClick} dangerouslySetInnerHTML={{ __html: infographic }} />
  )
}
