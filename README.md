# utilities

Shared code and configuration for the OneApp Node and React repositories. Yarn 1 workspaces with
Turbo.

| Package | Contents |
| --- | --- |
| `packages/ui` | React 19 components (Radix UI, Sass, lucide icons) with Storybook |
| `packages/server` | Auth, error, logger, async, constant, and type helpers |
| `packages/configs` | TypeScript, ESLint, Prettier, and Stylelint configuration |
| `packages/shell` | Small script helpers |

## Use in another repository

Consumers depend on the whole repository, pinned to a commit:

```json
"utilities": "git+https://${GIT_ACCESS_TOKEN}@github.com/Gaurav-Sachdeva1904/utilities.git#<commit>"
```

```ts
import { Button, UIProvider } from 'utilities/packages/ui';
import 'utilities/packages/ui/dist/ui.css';
```

Extend configs by path, for example
`utilities/packages/configs/typescript/tsconfig.backend.json` or
`utilities/packages/configs/lint/config.backend.js`.

Built `dist` output is committed because consumers use it directly. After changing source, rebuild,
commit `dist`, and bump the pinned commit in each consumer (`expense-tracker`, `auth-service`,
`one-ui`, `oneapp-cluster`).

## Develop

```bash
yarn install
yarn build
yarn lint
yarn storybook:start
```

There is no automated test suite yet.
