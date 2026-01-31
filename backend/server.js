const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Base de données FAKE (en mémoire)
let users = [
  { email: "test@mail.com", balance: 1000 }
];

// Connexion utilisateur
app.post("/login", (req, res) => {
  const { email } = req.body;
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  res.json(user);
});

// Envoyer de l'argent
app.post("/send", (req, res) => {
  const { from, to, amount } = req.body;

  const sender = users.find(u => u.email === from);
  let receiver = users.find(u => u.email === to);

  if (!sender || sender.balance < amount) {
    return res.status(400).json({ message: "Solde insuffisant" });
  }

  if (!receiver) {
    receiver = { email: to, balance: 0 };
    users.push(receiver);
  }

  sender.balance -= amount;
  receiver.balance += amount;

  res.json({ message: "Paiement réussi", sender });
});

app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});
