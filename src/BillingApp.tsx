import { Routes, Route } from 'react-router-dom'
import type { MfeProps } from 'mfe-contract'

function Invoices() {
    return <div>Invoices</div>
}

function Payments() {
    return <div>Payments</div>
}

export default function BillingApp({ user, selectedMandator }: MfeProps) {
    const canAccess = user.permissions.includes('billing.read')

    return (
        <div style={{ padding: 20 }}>
            <h2>Billing Module — {selectedMandator.name}</h2>
            <p>Logged user: {user.username}</p>

            {!canAccess && (
                <p style={{ color: 'crimson' }}>
                    User lacks the <code>billing.read</code> permission.
                </p>
            )}

            <Routes>
                <Route path="/" element={<Invoices />} />
                <Route path="payments" element={<Payments />} />
            </Routes>
        </div>
    )
}
