// נור צובח 214459463
// לרה חורי 211565445
// 50-2
const express = require("express");
const app = express();
const port = 3000;

// Logger Middleware
//מדפיס סוג בקשה, נתיב ותאריך
function logger(req, res, next) {
  const now = new Date().toLocaleString();
  console.log(`[${req.method}] ${req.path} - ${now}`);
  next();
}

//authorization Middleware
// מאפשר גישה רק אם user=admin
function checkAdmin(req, res, next) {
  if (req.query.user === "admin") {
    console.log("User authorized");
    next();
  } else {
    res.status(403).send("Access Denied.");
  }
}

// הפעלת logger על כל המסלולים
app.use(logger);

//routers
// home
app.get("/", (req, res) => {
  res.send("Welcome to the Home Page.");
});

// Public page
app.get("/public", (req, res) => {
  res.send("This is a public page.");
});

// Admin page (עם הרשאה)
app.get("/admin", checkAdmin, (req, res) => {
  res.send("Welcome to the Admin Page!");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
