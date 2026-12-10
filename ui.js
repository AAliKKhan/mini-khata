// Page wiring and localStorage saving. All khata rules live in logic.js.
(function () {
  var STORAGE_KEY = "mini-khata-data";

  function loadSavedData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : undefined;
    } catch (e) {
      return undefined;
    }
  }

  var khata = createKhata(loadSavedData());

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
  }

  function showMessage(text, isError) {
    var message = document.getElementById("message");
    message.textContent = text;
    message.className = isError ? "error" : "success";
  }

  function todayText() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
  }

  function resetDates() {
    document.getElementById("udhaar-date").value = todayText();
    document.getElementById("payment-date").value = todayText();
  }

  function fillCustomerSelect(select) {
    select.innerHTML = "";
    khata.getData().customers.forEach(function (customer) {
      var option = document.createElement("option");
      option.value = customer.phone;
      option.textContent = customer.name + " (" + customer.phone + ")";
      select.appendChild(option);
    });
  }

  function renderCustomers() {
    var list = document.getElementById("customer-list");
    list.innerHTML = "";

    var customers = khata.getData().customers;
    if (customers.length === 0) {
      var empty = document.createElement("li");
      empty.textContent = "No customers yet. Add your first customer above.";
      list.appendChild(empty);
      return;
    }

    customers.forEach(function (customer) {
      var item = document.createElement("li");
      item.textContent =
        customer.name +
        " (" + customer.phone + ")" +
        " — Balance: Rs " + khata.getBalance(customer.phone) +
        " / Limit: Rs " + customer.limit;
      list.appendChild(item);
    });
  }

  function renderTotal() {
    document.getElementById("total-outstanding").textContent =
      "Total outstanding: Rs " + khata.getTotalOutstanding();
  }

  function render() {
    fillCustomerSelect(document.getElementById("udhaar-phone"));
    fillCustomerSelect(document.getElementById("payment-phone"));
    renderCustomers();
    renderTotal();
  }

  function handleResult(result, successText) {
    if (!result.ok) {
      showMessage(result.error, true);
      return false;
    }
    saveData();
    showMessage(successText, false);
    render();
    return true;
  }

  function normalizePhone(value) {
    return String(value).replace(/[\s-]/g, "");
  }

  document.getElementById("customer-form").addEventListener("submit", function (event) {
    event.preventDefault();

    var phone = normalizePhone(document.getElementById("customer-phone").value);
    if (!/^03\d{9}$/.test(phone)) {
      showMessage("Phone must be a Pakistani mobile like 03001234567", true);
      return;
    }

    var result = khata.addCustomer({
      name: document.getElementById("customer-name").value,
      phone: phone,
      limit: Number(document.getElementById("customer-limit").value)
    });

    if (handleResult(result, "Customer added")) {
      event.target.reset();
    }
  });

  document.getElementById("udhaar-form").addEventListener("submit", function (event) {
    event.preventDefault();

    var phone = document.getElementById("udhaar-phone").value;
    if (!phone) {
      showMessage("Add a customer first", true);
      return;
    }

    var result = khata.addUdhaar(
      phone,
      Number(document.getElementById("udhaar-amount").value),
      document.getElementById("udhaar-date").value
    );

    if (handleResult(result, "Udhaar added")) {
      event.target.reset();
      resetDates();
      render();
    }
  });

  document.getElementById("payment-form").addEventListener("submit", function (event) {
    event.preventDefault();

    var phone = document.getElementById("payment-phone").value;
    if (!phone) {
      showMessage("Add a customer first", true);
      return;
    }

    var result = khata.addPayment(
      phone,
      Number(document.getElementById("payment-amount").value),
      document.getElementById("payment-date").value
    );

    if (handleResult(result, "Payment received")) {
      event.target.reset();
      resetDates();
      render();
    }
  });

  resetDates();
  render();
})();
