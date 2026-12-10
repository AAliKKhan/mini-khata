# plan.md: HOW we will build it

## Files
(What does each file do?)
- `index.html`: the page — customer/udhaar/payment forms, a summary line showing the total outstanding udhaar, and the customer list with balances.
- `logic.js`: the rules only. Pure logic, no page/DOM access and no localStorage. Exposes `createKhata(savedData)`.
- `ui.js`: buttons/forms wiring, rendering the customer list and the total outstanding line, showing plain-language error messages, strict PK phone check for the form (strip spaces/dashes, require `03` + 9 digits, pass normalized digits to `logic.js`), converting form amounts with `Number(...)`, defaulting dates to today, and saving/loading data with localStorage (R7; unparseable stored JSON → start empty).
- `client-brief.md`: the client's requirements (R1–R7). Read-only input.
- `spec.md` / `plan.md` / `tasks.md`: SDD documents — what, how, and in what order.
- `tests.html` + `test-tool.js` + `tests.js`: test runner and tests T1–T8. Do not change `test-tool.js`, `tests.html`, or T1–T8 in `tests.js`.
- Load `logic.js` and `ui.js` in `index.html` with normal `<script>` tags, not `type="module"`.

## Data
(What do we save, and what does it look like?)
- Saved data (returned by `getData()`, passed back into `createKhata(savedData)`, stored by `ui.js` in localStorage):
  ```js
  {
    customers: [
      { name: "Ahmed", phone: "0300-1", limit: 5000 }
    ],
    transactions: [
      { phone: "0300-1", type: "udhaar", amount: 1500, date: "2026-12-01" },
      { phone: "0300-1", type: "payment", amount: 500, date: "2026-12-02" }
    ]
  }
  ```
- Balance is never stored; it is computed from transactions (R3): sum of udhaar minus sum of payments for that phone.
- `ui.js` reads the customer list (with computed balances) from `getData()` to render the page.

## Functions
(Which function follows which rule?)
- `createKhata(savedData)` — builds a khata, optionally restored from saved data (R7). Returns the functions below.
- `addCustomer({ name, phone, limit })` — R1: trimmed non-empty name/phone required, phone unique (trimmed exact compare), limit integer number > 0 (strings/floats refused). Returns `{ ok: true }` or `{ ok: false, error }` (R6).
- `addUdhaar(phone, amount, date)` — known phone required, R2 (integer number > 0), real calendar date required (`YYYY-MM-DD`), R4 (cannot exceed limit; exactly at limit allowed), R6 (refusal changes nothing).
- `addPayment(phone, amount, date)` — known phone required, R2, real calendar date required, R5 (cannot exceed current balance), R6.
- `getBalance(phone)` — R3: udhaar minus payments for that customer; separate per customer; unknown phone returns 0.
- `getTotalOutstanding()` — R8: sum of every customer's balance; 0 when there are no customers; never stored, always computed.
- `getData()` — data to save (R7); `ui.js` saves it to localStorage and passes it back to `createKhata(savedData)` on load.

## How we will test
- Written logic: open `tests.html` in a browser — tests T1–T8 must all pass. Add own tests only at the bottom of `tests.js`; never change T1–T8, `test-tool.js`, or `tests.html`.
- Page (after the UI task): manually add a customer, add udhaar, receive a payment, check balances; try a duplicate phone, an over-limit udhaar and an over-balance payment and confirm a clear message with no change (R6); refresh the page and confirm the data is still there (R7); check the total outstanding line equals the sum of the balances in the list (R8).
- One task at a time (see `tasks.md`): run the tests, commit the verified step to GitHub, then stop for review.
