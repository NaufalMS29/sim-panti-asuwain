# Automated Test Suite Design

## Goal and agreed scope

Build an automated test suite for the existing sim-panti-asuwain application
that exercises the requested feature, role, API, and browser workflows. "Full
coverage" means every listed scenario is represented by automated tests; it
does not impose a global 100% line or branch coverage threshold.

The five application roles are Admin, Pengurus Panti, Anak Panti, Donatur
Tetap, and Donatur Tidak Tetap. Tests must never use the primary application
database or real external service credentials.

The current child document experience is intentionally read-only: a child may
view, preview, and download their own documents, while staff upload and manage
documents. This test scope preserves the existing behavior and does not add
child uploads.

## Test architecture

- **Vitest** covers the complete role-permission matrix, route permissions,
  domain utilities and validation schemas, private document storage rules,
  seed idempotency, and private-file migration safety.
- **Playwright API/integration** covers private document endpoint behavior and
  role-based access or mutation denial for sensitive operations.
- **Playwright browser E2E** covers the public landing and visit flows,
  authentication, and dashboard journeys for every role. Browser contexts use
  generated `storageState` files per role to avoid repeating logins.
- Server actions remain the authorization boundary for mutations. Tests must
  verify both hidden/disabled UI controls where applicable and server-side
  rejection when an unauthorized role attempts a mutation.

The suite adds `test:unit`, `test:api`, `test:e2e`, and `test:all` npm scripts.
The aggregate script runs unit/integration checks, API checks, and browser
flows in a deterministic order.

## Coverage scenarios

### Unit and security

- Assert every permission against each role, including denied permissions,
  and exercise dashboard route/menu access rules.
- Reject traversal, malformed storage keys, unsupported extensions, invalid
  MIME types, and invalid document IDs; accept supported private document
  types and verify resolved paths stay under private storage.
- Exercise all feature validation/domain utilities, including boundary and
  invalid-input cases for schemas and helpers across auth, users, pengurus,
  anak-panti, alumni, donasi, keuangan, inventaris, kunjungan, kegiatan, CMS,
  legalitas, profil, and berkas-anak.
- Run the real seed command twice against the isolated test database. Verify
  the five roles remain unique and the bootstrap Admin's existing password is
  not overwritten.
- Exercise migration help/unknown-argument/invalid-flag guards, default and
  explicit dry-run behavior, and confirmed apply behavior. Apply tests use a
  temporary working directory and disposable test records/files only, and
  verify source deletion happens only after destination verification.

### API and authorization

- For `/api/berkas-anak/[id_berkas]`, cover unauthenticated denial,
  cross-child isolation, permitted staff access, denied staff access, malformed
  and unsafe identifiers, missing records/files, and response privacy,
  content, and download headers.
- Exercise protected dashboard routes and sensitive server-action mutations
  under each relevant role, including users, pengurus, anak records,
  donations, finances, inventory, visit approvals, CMS, and legal documents.
- Verify Pengurus Panti can read `/dashboard/data-pengurus` but cannot see
  mutation controls or perform create/update/delete/password-reset actions.

### Browser E2E

- **Public:** render profile, organization structure, needs, activities, and
  news; submit a visit request in `#kunjungan`; track its ticket.
- **Authentication:** valid and invalid credential login, logout/session
  behavior, protected-route redirect, registration/OTP, and password reset
  using a local test mail sink. Google OAuth must be stubbed; tests must not
  call Google's live service.
- **Admin:** exercise primary create/read/update/delete flows for users,
  pengurus, child records and documents, alumni, donors and donations,
  finances, inventory/logistics, visits, activities, news, CMS profile/
  structure/needs, legal documents, and own profile.
- **Pengurus Panti:** verify access to permitted operational areas, the
  read-only pengurus page, and rejected unauthorized mutations.
- **Anak Panti:** verify own dashboard and document listing, preview and
  download, and denial when requesting another child's document. Do not expect
  a child upload control.
- **Donatur Tetap and Donatur Tidak Tetap:** submit money and goods donations,
  verify own donation history, and update own profile.

## Isolation, fixtures, and cleanup

- Use an explicit `TEST_DATABASE_URL` and fail closed if it is absent or points
  to the same database as `DATABASE_URL`. Test commands must never silently
  fall back to `.env`'s application database.
- Create uniquely named role fixtures only in the test database. Clean fixture
  rows, uploaded files, temporary migration directories, and generated
  Playwright state after the run, including failed runs where teardown is
  possible.
- Store browser state and generated uploads under ignored test paths; do not
  commit credentials, storage state, or test data.
- Use only local/stubbed email and OAuth dependencies. Do not contact a real
  SMTP provider, Google OAuth, or production endpoints.

## Planned files

### Configuration and documentation

- `vitest.config.ts`
- `playwright.config.ts`
- `.env.test.example`
- `package.json` and `package-lock.json`
- `.gitignore`
- `README.md` testing instructions

### Unit and integration tests

- `tests/unit/rbac.test.ts`
- `tests/unit/berkas-storage.test.ts`
- `tests/unit/domain-validation.test.ts`
- `tests/integration/seed-idempotency.test.ts`
- `tests/integration/private-berkas-migration.test.ts`

### API and browser tests

- `tests/api/berkas-anak.spec.ts`
- `tests/api/role-authorization.spec.ts`
- `tests/e2e/public.spec.ts`
- `tests/e2e/auth.spec.ts`
- `tests/e2e/admin-crud.spec.ts`
- `tests/e2e/pengurus.spec.ts`
- `tests/e2e/anak-berkas.spec.ts`
- `tests/e2e/donatur.spec.ts`

### Test harness

- `tests/support/test-db.ts`
- `tests/support/fixtures.ts`
- `tests/support/auth-state.ts`
- `tests/support/global-setup.ts`
- `tests/support/global-teardown.ts`
- Generated per-role states under `tests/.auth/` (ignored by Git)

Production behavior should remain unchanged. Any necessary testability seam
must be minimal, preserve existing runtime behavior, and be justified by a
test that cannot otherwise safely exercise the requirement.

## Acceptance criteria

1. `npm run test:unit`, `npm run test:api`, `npm run test:e2e`, and
   `npm run test:all` are available and documented.
2. Tests cover every scenario in the unit/security, API/authorization, and
   E2E sections above, including both donor roles and negative authorization
   cases.
3. Test execution fails safely without an explicit isolated database and
   cannot write to the configured primary database.
4. Test records, files, temporary directories, and generated browser states
   are cleaned up; no real user data or external credentials are used.
5. The complete suite and repository lint/build checks pass in the isolated
   test environment.
