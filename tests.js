// The 8 given tests. Do not change them. Add your own at the bottom.
function shop() { const k = createKhata(); accepted(k.addCustomer({ name: "Ahmed", phone: "0300-1", limit: 5000 }), "Add customer"); return k; }

test("T1 (R3) Udhaar of 1,500 makes the balance 1,500", () => {
  const k = shop(); accepted(k.addUdhaar("0300-1", 1500, "2026-12-01")); equal(k.getBalance("0300-1"), 1500, "Balance");
});
test("T2 (R3) Payment of 500 makes the balance 1,000", () => {
  const k = shop(); k.addUdhaar("0300-1", 1500, "2026-12-01"); accepted(k.addPayment("0300-1", 500, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T3 (R1) The same phone number twice is refused", () => {
  const k = shop(); refused(k.addCustomer({ name: "Sara", phone: "0300-1", limit: 3000 }), "Second customer");
});
test("T4 (R2) Amounts of 0 and -100 are refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", 0, "2026-12-01"), "Amount 0"); refused(k.addUdhaar("0300-1", -100, "2026-12-01"), "Amount -100"); equal(k.getBalance("0300-1"), 0, "Balance");
});
test("T5 (R4) Udhaar exactly up to the limit is accepted", () => {
  const k = shop(); k.addUdhaar("0300-1", 4000, "2026-12-01"); accepted(k.addUdhaar("0300-1", 1000, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T6 (R4, R6) Rs 1 above the limit is refused and the balance stays the same", () => {
  const k = shop(); k.addUdhaar("0300-1", 5000, "2026-12-01"); refused(k.addUdhaar("0300-1", 1, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T7 (R5) A payment bigger than the balance is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", 1001, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T8 (R3) Two customers have separate balances", () => {
  const k = shop(); accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 })); k.addUdhaar("0300-1", 700, "2026-12-01"); k.addUdhaar("0300-2", 200, "2026-12-01");
  equal(k.getBalance("0300-1"), 700, "Ahmed"); equal(k.getBalance("0300-2"), 200, "Sara");
});

// MY TESTS
test("T9 (R6) Unknown phone udhaar/payment refused, balance 0", () => {
  const k = shop(); refused(k.addUdhaar("0300-999", 100, "2026-12-01"), "Unknown udhaar"); refused(k.addPayment("0300-999", 100, "2026-12-01"), "Unknown payment"); equal(k.getBalance("0300-999"), 0, "Unknown balance");
});
test("T10 (R2, R6) String/float amounts and impossible dates refused, balance unchanged", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addUdhaar("0300-1", "500", "2026-12-02"), "String amount"); refused(k.addPayment("0300-1", 10.5, "2026-12-02"), "Float amount"); refused(k.addUdhaar("0300-1", 100, "2026-02-30"), "Impossible date"); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T11 (R7) getData/restore round-trip keeps balances", () => {
  const k = shop(); k.addUdhaar("0300-1", 1500, "2026-12-01"); k.addPayment("0300-1", 500, "2026-12-02"); const restored = createKhata(k.getData()); equal(restored.getBalance("0300-1"), 1000, "Restored balance"); equal(restored.getData().customers.length, 1, "Restored customers");
});
test("T12 (R8) Total outstanding is the sum of all balances, 0 with no customers", () => {
  const empty = createKhata(); equal(empty.getTotalOutstanding(), 0, "Empty shop");
  const k = shop(); equal(k.getTotalOutstanding(), 0, "No udhaar yet");
  k.addUdhaar("0300-1", 1500, "2026-12-01"); k.addPayment("0300-1", 500, "2026-12-02");
  accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 })); k.addUdhaar("0300-2", 200, "2026-12-01");
  equal(k.getTotalOutstanding(), 1200, "Total = 1000 + 200");
  refused(k.addUdhaar("0300-2", 5000, "2026-12-02"), "Over limit");
  equal(k.getTotalOutstanding(), 1200, "Refusal did not change the total");
});
