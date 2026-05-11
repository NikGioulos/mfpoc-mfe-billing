# mfe-billing

Billing micro-frontend. Independently developed and deployed. Mounted
by the shell under `/billing`. Owned by the Billing team.

Runs at <http://localhost:5003>.

## Related repos

| Repo | Role |
|---|---|
| `shell` | Hosts this MFE behind the `/billing` route, supplies `MfeProps` (user, navigate, basePath, selectedMandator). |
| `mfe-contract` | Defines the `MfeProps` / `ShellUser` / `Mandator` types this MFE consumes via `file:../mfe-contract`. |

## Run

```bash
npm install
npm run dev
```

The Vite dev server serves the federated entry at
`http://localhost:5003/remoteEntry.js` — that URL is what the shell's
runtime manifest points at. You can run this MFE on its own (the
standalone wrapper in `src/Standalone.tsx` mocks the shell's props), but
the production deploy target is "expose `./BillingApp` and let the shell
mount it".

## What it exposes

`vite.config.ts` declares the federation surface:

```ts
federation({
  name: 'billing',
  filename: 'remoteEntry.js',
  exposes: {
    './BillingApp': './src/bootstrap.tsx',
  },
  shared: { react, react-dom, react-router-dom },
})
```

The only contract this MFE exposes is the default export of
`src/bootstrap.tsx`, which is a one-line re-export of `BillingApp`.

## The exposed component

`src/BillingApp.tsx` is a React component accepting `MfeProps`:

```ts
import type { MfeProps } from 'mfe-contract'

export default function BillingApp({ user, selectedMandator }: MfeProps) {
  // ... renders the billing UI for the selected mandator ...
}
```

The shell guarantees `selectedMandator` is non-null at the point this
MFE renders — see the shell's MfeHost gate. Internally it also checks
`user.permissions.includes('billing.read')` as defense-in-depth.

## Permission

The shell only mounts this MFE for users with the `billing.read`
permission (configured in the shell's manifest, not here). The current
dev user lacks that permission, so:

- the Billing link is hidden in the shell's nav,
- direct navigation to `/billing` shows the shell's 403 page,
- the MFE never actually loads in the demo.

The MFE's own internal `billing.read` check is a backstop in case the
manifest is misconfigured.

## Adding this MFE to a shell

In the shell's manifest, add:

```json
{
  "key": "billing",
  "label": "Billing",
  "path": "/billing",
  "entry": "http://localhost:5003/remoteEntry.js",
  "module": "billing/BillingApp",
  "requiredPermission": "billing.read"
}
```

No code change is needed in the shell repo.

## Files

```
src/
├── BillingApp.tsx   the exposed component (the only thing the shell loads)
├── bootstrap.tsx    export { default } from './BillingApp' — federation surface
├── Standalone.tsx   standalone-dev wrapper with mock MfeProps
├── main.tsx         standalone-dev bootstrap — never reached via federation
└── index.css        styling
vite.config.ts       federation config (name, exposes, shared deps)
```
