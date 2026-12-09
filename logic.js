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

  function getBalance() {
    return 0;
  }

  return {
    addCustomer: addCustomer,
    getBalance: getBalance
  };
}
