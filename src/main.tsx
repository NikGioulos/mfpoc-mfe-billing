import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useNavigate } from 'react-router-dom'
import './index.css'
import BillingApp from './BillingApp'
import type { ShellUser } from 'mfe-contract'

/**
 * Standalone-dev entry. Only runs when this MFE is opened directly in a
 * browser (http://localhost:5003). Production never hits this file — the
 * shell only loads remoteEntry.js → federation expose → BillingApp.
 *
 * Mocks the shell's MfeProps so we exercise the *real* component the shell
 * will load, not a Vite-scaffold demo. Update the mock as needed when
 * developing features that depend on the user's roles or permissions.
 */
const mockUser: ShellUser = {
    username: 'standalone-dev',
    roles: ['admin'],
    permissions: ['billing.read'],
}

function Standalone() {
    const navigate = useNavigate()
    return <BillingApp user={mockUser} basePath="" navigate={navigate} />
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Standalone />
        </BrowserRouter>
    </StrictMode>,
)
