// Mini Khata rules only. No page/DOM access and no localStorage here.
function createKhata(savedData) {
  var customers = [];
  var transactions = [];

  if (savedData && Array.isArray(savedData.customers)) {
    customers = savedData.customers.map(function (c) {
      return { name: c.name, phone: c.phone, limit: c.limit };
    });
  }
  if (savedData && Array.isArray(savedData.transactions)) {
    transactions = savedData.transactions.map(function (t) {
      return { phone: t.phone, type: t.type, amount: t.amount, date: t.date };
    });
  }

  function isWholeRupeesAboveZero(value) {
    return typeof value === "number" && Number.isInteger(value) && value > 0;
  }

  function trimmedText(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function findCustomer(phone) {
    var cleanPhone = trimmedText(phone);
    for (var i = 0; i < customers.length; i++) {
      if (customers[i].phone === cleanPhone) return customers[i];
    }
    return null;
  }

  function addCustomer(input) {
    var data = input || {};
    var name = trimmedText(data.name);
    var phone = trimmedText(data.phone);

    if (!name) return { ok: false, error: "Name is required" };
    if (!phone) return { ok: false, error: "Phone number is required" };
    if (!isWholeRupeesAboveZero(data.limit)) {
      return { ok: false, error: "Udhaar limit must be whole rupees above 0" };
    }
    if (findCustomer(phone)) {
      return { ok: false, error: "This phone number already has a customer" };
    }

    customers.push({ name: name, phone: phone, limit: data.limit });
    return { ok: true };
  }

  function isValidDate(date) {
    if (typeof date !== "string") return false;
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    if (!match) return false;
    var year = Number(match[1]);
    var month = Number(match[2]);
    var day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1) return false;
    var leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    var daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return day <= daysInMonth[month - 1];
  }

  function getBalance(phone) {
    var cleanPhone = trimmedText(phone);
    var balance = 0;
    for (var i = 0; i < transactions.length; i++) {
      if (transactions[i].phone !== cleanPhone) continue;
      if (transactions[i].type === "udhaar") balance += transactions[i].amount;
      if (transactions[i].type === "payment") balance -= transactions[i].amount;
    }
    return balance;
  }

  function addUdhaar(phone, amount, date) {
    var customer = findCustomer(phone);
    if (!customer) return { ok: false, error: "Customer not found" };
    if (!isWholeRupeesAboveZero(amount)) {
      return { ok: false, error: "Amount must be whole rupees above 0" };
    }
    if (!isValidDate(date)) {
      return { ok: false, error: "Date must be a real date like 2026-12-09" };
    }
    if (getBalance(customer.phone) + amount > customer.limit) {
      return { ok: false, error: "This udhaar is above the customer's limit" };
    }

    transactions.push({ phone: customer.phone, type: "udhaar", amount: amount, date: date });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    var customer = findCustomer(phone);
    if (!customer) return { ok: false, error: "Customer not found" };
    if (!isWholeRupeesAboveZero(amount)) {
      return { ok: false, error: "Amount must be whole rupees above 0" };
    }
    if (!isValidDate(date)) {
      return { ok: false, error: "Date must be a real date like 2026-12-09" };
    }
    if (amount > getBalance(customer.phone)) {
      return { ok: false, error: "Payment is more than the balance" };
    }

    transactions.push({ phone: customer.phone, type: "payment", amount: amount, date: date });
    return { ok: true };
  }

  function getTotalOutstanding() {
    var total = 0;
    for (var i = 0; i < customers.length; i++) {
      total += getBalance(customers[i].phone);
    }
    return total;
  }

  function getData() {
    return {
      customers: customers.map(function (c) {
        return { name: c.name, phone: c.phone, limit: c.limit };
      }),
      transactions: transactions.map(function (t) {
        return { phone: t.phone, type: t.type, amount: t.amount, date: t.date };
      })
    };
  }

  return {
    addCustomer: addCustomer,
    addUdhaar: addUdhaar,
    addPayment: addPayment,
    getBalance: getBalance,
    getTotalOutstanding: getTotalOutstanding,
    getData: getData
  };
}
