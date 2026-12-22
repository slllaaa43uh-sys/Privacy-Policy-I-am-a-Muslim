# Security Specification — Ana Muslim Account Deletion Portal

## Scope
This web portal shares the production Firebase project (`gen-lang-client-0117571342`) and named Firestore database (`ai-studio-android-ecb6c613-c86f-4921-9d77-608c53191f94`) used by the Android app `com.aistudio.anamuslim.quranqibla.mhaglm`.

**Important:** This web portal ONLY performs `get` and `delete` operations on `/users/{request.auth.uid}`. It must NOT overwrite the Android app's existing rules for live chat rooms or abuse report collections.

## Data Invariants
1. A user may only read (`get`) their own `/users/{userId}` document (`request.auth.uid == userId`).
2. A user may only delete (`delete`) their own `/users/{userId}` document (`request.auth.uid == userId`).
3. No unauthenticated access or `list` queries on `/users` are permitted (PII protection).
4. Document IDs must satisfy `isValidId(userId)` (`^[a-zA-Z0-9_\-]+$`, length <= 128).
5. Client writes (`create`/`update`) are not performed by this deletion portal; if enabled in the Android app rules, strict schema validation and immutable `uid` enforcement are required.

## Dirty Dozen Payloads (Rejected with PERMISSION_DENIED)
1. Unauthenticated `get` on `/users/{uid}` -> DENIED
2. Unauthenticated `delete` on `/users/{uid}` -> DENIED
3. Authenticated user A `get` on `/users/{userB}` (cross-tenant PII read) -> DENIED
4. Authenticated user A `delete` on `/users/{userB}` (cross-tenant deletion) -> DENIED
5. Authenticated user A `list` on `/users` (bulk email scraping) -> DENIED
6. Path poisoning with oversized/invalid ID `>128` chars on `/users/{badId}` -> DENIED
7. Shadow field injection (`isAdmin: true`, `role: "admin"`) on create/update -> DENIED
8. Spoofed `uid` mismatch (`data.uid != userId`) on create/update -> DENIED
9. Oversized `displayName` (`>120` chars) on create/update -> DENIED
10. Oversized `email` (`>254` chars) or non-string type -> DENIED
11. Unverified email spoof trying privileged operations -> DENIED
12. Write to undeclared collection paths (default-deny catch-all) -> DENIED
