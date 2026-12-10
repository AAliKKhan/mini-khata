# spec.md: WHAT we are building

## Goal
A small shop owner in Karachi keeps udhaar (credit) in a paper khata and makes mistakes. Mini Khata is a simple web page that replaces the paper khata: it shows who owes how much, keeps each customer's balance separate, and still remembers the data after the page is refreshed.

## Features
- Add a customer (name, phone, udhaar limit)
- Add udhaar for a customer
- Receive a payment from a customer
- Show every customer with their balance

## Rules
(Use the same numbers as client-brief.md.)
- R1: A customer needs a name, a phone number and an udhaar limit (whole rupees, above 0). Two customers cannot have the same phone number.
- R2: Udhaar and payment amounts are whole rupees, more than 0.
- R3: Balance = all udhaar minus all payments. Each customer has a separate balance.
- R4: New udhaar cannot take the balance above the limit. Exactly at the limit is allowed.
- R5: A payment cannot be more than the balance.
- R6: If something is refused, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.
- R8: The page must show a total of all outstanding udhaar (the sum of every customer's balance).

## Edge cases
(What can go wrong? What should the app do then?)
- Duplicate phone number when adding a customer: refuse (R1, R6).
- Empty name or phone, or a limit that is 0, negative or not a whole number: refuse (R1, R6).
- Udhaar/payment amount that is 0, negative or not a whole number: refuse (R2, R6).
- Udhaar or payment for a phone number that has no customer: refuse with a clear message, nothing changes (R6); `getBalance` for an unknown phone returns 0.
- Amount/limit given to `logic.js` as a numeric string, float, NaN or Infinity: refuse (R1, R2, R6). The page (`ui.js`) converts form input to numbers before calling `logic.js`.
- Missing, wrongly formatted or impossible date (e.g. `2026-02-30`) for udhaar/payment: refuse (R6). Dates must be real calendar dates in `YYYY-MM-DD` form.
- Phone format: `logic.js` accepts any trimmed non-empty phone string (so test phones like `0300-1` work); only the page form enforces a strict Pakistani mobile (`03` + 9 digits, spaces/dashes stripped) before calling `logic.js`.
- New udhaar that would take the balance above the limit: refuse; exactly at the limit is allowed (R4).
- Payment larger than the current balance: refuse (R5, R6).
- Every refusal leaves the saved data and balances unchanged (R6).
- No customers yet: the total outstanding is 0 and the page shows it (R8).
- A refusal (over-limit, over-payment, bad input) never changes the total outstanding, because it never changes any balance (R6, R8).

## Not included
(What are we NOT building?)
- Login, online payment, SMS (from client-brief.md).
- Editing or deleting customers, sending reminders, multiple shops/users, or any backend/server.

## Change log
- Version 1: first version
- Clarifications agreed before coding: integer-number amounts/limits in `logic.js` (UI converts), real `YYYY-MM-DD` calendar dates required, unknown phone refused for adds with balance 0, strict PK phone format enforced in the page form only.
- Version 2: client change — R8: the page must show a total of all outstanding udhaar.
