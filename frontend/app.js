let currentUser = null;

function login() {
  const email = document.getElementById("email").value;

  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  })
    .then(res => res.json())
    .then(data => {
      currentUser = data;
      document.getElementById("balance").innerText =
        "Solde: " + data.balance + " €";
    });
}

function sendMoney() {
  const to = document.getElementById("to").value;
  const amount = Number(document.getElementById("amount").value);

  fetch("http://localhost:3000/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      from: currentUser.email,
      to,
      amount
    })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      currentUser = data.sender;
      document.getElementById("balance").innerText =
        "Solde: " + currentUser.balance + " €";
    });
}
