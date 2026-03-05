const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
res.send(`
<form method="post" action="/login">
Username: <input name="username"><br>
Password: <input type="password" name="password"><br>
<button>Login</button>
</form>
`);
});
app.post("/login", (req, res) => {
const { username } = req.body;
if (username.length > 6)
res.send("Username must not exceed 6 characters");
else
res.send("Login Successful");
});
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
