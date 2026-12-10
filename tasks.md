# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [x] Task 1 (R1): In `logic.js`, implement `createKhata(savedData)` skeleton and `addCustomer({ name, phone, limit })` — refuse missing name/phone, non-whole or <= 0 limit, and duplicate phone (R6: return `{ ok: false, error }`, nothing changes). Check: open `tests.html`; T3 passes and adding Ahmed in the test setup is accepted.
- [x] Task 2 (R2, R3): Implement `addUdhaar(phone, amount, date)` and `getBalance(phone)` — refuse amounts that are 0, negative or not whole; balance is the total udhaar for that phone. Check: `tests.html` T1 and T4 pass.
- [x] Task 3 (R2, R3, R5): Implement `addPayment(phone, amount, date)` — refuse invalid amounts and any payment larger than the balance. Check: `tests.html` T2 and T7 pass.
- [x] Task 4 (R4, R6): In `addUdhaar`, refuse udhaar that would take the balance above the customer's limit (exactly at the limit allowed), leaving the balance unchanged on refusal. Check: `tests.html` T5 and T6 pass.
- [x] Task 5 (R1, R3, R6): Verify two customers keep separate balances and that every refusal (duplicate phone, unknown phone, invalid amount, over-limit, over-payment) changes nothing and returns a clear error message. Check: `tests.html` T3 and T8 pass, with all of T1–T8 green.
- [x] Task 6 (R7): Implement `getData()` and restoring via `createKhata(savedData)` so customers, limits and transactions survive a save/restore round-trip. Check: save with `getData()`, rebuild with `createKhata(savedData)`, balances match; `tests.html` still passes.
- [x] Task 7 (R1–R7): Build the page — `index.html` forms/list plus `ui.js` wiring and localStorage save/load: add customer, add udhaar, receive payment, show every customer with balance, show clear error messages, keep data after refresh. Check: manual run-through of all cases above in the browser, then `tests.html` T1–T8 all pass.
- [x] Task 8 (R8): Show the total of all outstanding udhaar — `getTotalOutstanding()` in `logic.js` (sum of all balances, 0 with no customers), a summary line in `index.html` rendered by `ui.js`. Check: `tests.html` T12 passes and the total on the page equals the sum of the balances in the list.
