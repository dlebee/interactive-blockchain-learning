import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { CookieConsent } from '../CookieConsent'
import './Layout.css'

export function Layout() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Suspense fallback={<div className="page page-loading" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <CookieConsent />
    </div>
  )
}
