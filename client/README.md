# DevFlow frontend

## Profile and account settings

Open **Profile & settings** from the home-page navigation, or go directly to
`/settings`. The page currently provides an accessible, responsive scaffold
and explains which account features are unavailable. It does not show
placeholder user details, accept profile edits, or report successful saves.

The backend currently has no authenticated current-user/profile endpoints,
profile update contract, or avatar upload endpoint. The `User` model contains
name and email but has no bio or avatar fields, and these fields are not
available through a current-user API. Account status is likewise not exposed
through that API, and no password-change, deactivation, or deletion actions
are provided. Those features must wait for the backend contracts; the
frontend does not call invented endpoints or store user data.

## Development

From the repository root:

```sh
npm run dev -w client
npm test -w client
npm run build -w client
```

The component tests use Vitest, React Testing Library, and jsdom.
