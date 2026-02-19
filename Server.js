const express = require("express");
const app = express();

app.use(express.json());

const PORT = 3000;

let users = [
  { id: 1, name: "Rahul", email: "rahul@gmail.com", age: 22 },
  { id: 2, name: "Amit", email: "amit@gmail.com", age: 17 },
  { id: 3, name: "Rahul", email: "rahul2@gmail.com", age: 19 },
  { id: 4, name: "Priya", email: "priya@gmail.com", age: 25 }
];

// Search by name
app.get("/users/search", (req, res) => {
  const name = req.query.name;
  const filteredUsers = users.filter(
    user => user.name.toLowerCase() === name.toLowerCase()
  );
  res.json(filteredUsers);
});

// Get adults
app.get("/users/adults", (req, res) => {
  const adults = users.filter(user => user.age >= 18);
  res.json(adults);
});

// Get only emails
app.get("/users/emails", (req, res) => {
  const emails = users.map(user => user.email);
  res.json(emails);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
