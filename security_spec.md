# HarborLine Visuals — Firestore Security Specification (Phase 0)

## 1. Data Invariants

1. **Global Default Deny:** No document in Firestore is readable or writable unless explicitly matched and permitted.
2. **Public Multi-Agent Intake (Write-Only for Visitors):** Any visiting real estate agent, photographer, or brokerage may submit an inquiry (`create`) under `/inquiries/{inquiryId}` only if:
   - The document ID matches `^[a-zA-Z0-9_\-]+$` and is `<= 128` characters.
   - The payload contains the exact required/allowed key set (no shadow fields).
   - `status` is strictly `'new'` and `studioNotes` is strictly `''` (empty string) on create.
   - `createdAt == request.time` and `updatedAt == request.time`.
   - Every string conforms to length and pattern limits from `firebase-blueprint.json`.
   - `attachments` is a list of at most 25 metadata maps (no binary blobs).
3. **Strict PII Isolation:** Inquiry documents contain agent names, emails, and property addresses. `get` and `list` access on `/inquiries` is strictly restricted to verified administrators (`isAdmin()`). Unauthenticated users and signed-in non-admin users are always denied.
4. **Action-Based Admin Updates & Immutability:** Only verified admins may `update` or `delete` inquiries. Updates must pass `isValidInquiry(incoming())`, keep `referenceCode`, `fullName`, `email`, `companyName`, `propertyAddress`, `projectType`, `footageLink`, `projectDescription`, `additionalInfo`, `attachments`, and `createdAt` immutable, only affect `['status', 'studioNotes', 'updatedAt']`, and set `updatedAt == request.time`.
5. **Email Spoofing Protection:** Bootstrapped admin email matching (`orondestewart1@gmail.com`) strictly requires `request.auth.token.email_verified == true`.
6. **Admin Collection Lockdown:** `/admins/{adminId}` can only be `get` by the matching authenticated user (`request.auth.uid == adminId`). `list`, `create`, `update`, and `delete` are forbidden from all clients.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Attack Scenario | Target Path | Expected Result |
|---|----------------|-------------|-----------------|
| 1 | Unauthenticated `get` or `list` of `/inquiries` | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 2 | Signed-in non-admin `get` or `list` of `/inquiries` | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 3 | Spoofed admin email with `email_verified: false` reading `/inquiries` | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 4 | Inquiry `create` with shadow ghost field (`isVerified: true`) | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 5 | Inquiry `create` skipping initial workflow (`status: 'delivered'`) | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 6 | Inquiry `create` injecting private `studioNotes: 'approved free'` | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 7 | Inquiry `create` with forged client timestamp (`createdAt != request.time`) | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 8 | Inquiry `create` with 1.5 KB junk document ID | `/inquiries/<1500 chars>` | `PERMISSION_DENIED` |
| 9 | Inquiry `create` with invalid `footageLink` (`javascript:alert(1)`) | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 10 | Inquiry `create` with >25 attachment metadata items | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 11 | Inquiry `update` by admin with invalid status or mutated `email`/`createdAt` | `/inquiries/{id}` | `PERMISSION_DENIED` |
| 12 | Self-escalation `create` into `/admins/{ownUid}` | `/admins/{uid}` | `PERMISSION_DENIED` |

## 3. Verification Note

Because this workspace runs without a local Firebase Emulator JVM, security rule logic is verified statically with `@firebase/eslint-plugin-security-rules` and audited with unit assertions in `firestore.rules.test.ts` validating that every Dirty Dozen payload is rejected by the synchronized schema invariants and rules structure.
