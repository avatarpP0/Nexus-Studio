# Nexus Studio Security Specification

## 1. Data Invariants
1. Public visitors may view slot availability only via `/bookedSlots/{slotId}`, which contains zero PII (only date, time, serviceId, status, createdAt).
2. No two bookings can occupy the same date and time slot because `/bookedSlots/{slotId}` uses a deterministic document ID (`YYYY-MM-DD_HH-mm`) and forbids overwrite (`create` only).
3. Every `/bookings/{bookingId}` creation must atomically lock its matching `/bookedSlots/{slotId}` document (`existsAfter`).
4. Private client PII (`clientName`, `clientEmail`, `company`, `phone`, `notes`) in `/bookings/{bookingId}` can only be read or listed by verified studio admins (`isAdmin()`) or the authenticated user who owns the booking (`ownerUid == request.auth.uid`).
5. Guest submissions set `ownerUid == 'guest'` and are write-only from the guest client perspective; guests cannot read back or scrape any booking documents.
6. Status transitions are terminal once `'cancelled'` or `'completed'` (except by verified admins).

## 2. Adversarial Payloads Blocked
1. **Shadow Field Injection** on `/bookings`: extra field `isAdmin: true` or `discount: 100` -> blocked by `keys().hasOnly(...)`.
2. **Double-Booking Overwrite** on `/bookedSlots`: `setDoc` over an existing slot -> blocked because `update` is admin-only.
3. **Orphan Booking Write** on `/bookings`: creating a booking without creating `/bookedSlots/{slotId}` in the same transaction -> blocked by `existsAfter`.
4. **Cross-User PII Read**: signed-in user reading another user's `/bookings/{id}` -> blocked by `resource.data.ownerUid == request.auth.uid`.
5. **Blanket List Scraping**: unauthenticated or non-admin `getDocs(collection(db, 'bookings'))` -> blocked by `allow list`.
6. **Spoofed Unverified Admin Email**: token with `email == 'bedobebo920@gmail.com'` and `email_verified == false` -> blocked by `email_verified == true`.
7. **Forged Owner UID**: signed-in user creating a booking with `ownerUid: 'other-user'` or `'guest'` -> blocked by identity check.
8. **Fake Timestamp**: passing client timestamp instead of `serverTimestamp()` -> blocked by `createdAt == request.time`.
9. **Oversized Note/Field Poisoning**: `notes` > 1000 chars or `clientName` > 100 chars -> blocked by `.size()` guards.
10. **Invalid Document ID**: path containing spaces, symbols, or > 128 chars -> blocked by `isValidId()`.
11. **Terminal State Resurrection**: user changing a `'cancelled'` booking back to `'confirmed'` -> blocked by terminal state check.
12. **Price/Duration Tampering**: negative `priceUsd` or non-integer `durationMinutes` -> blocked by type and range checks.
