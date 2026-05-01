const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const app = express();




app.use(express.json());
app.use(cookieParser());

app.use(
  session({
    secret:  "secret-key",
    resave: false,
    saveUninitialized  : true,
  })
);


   app.get("/", (req, res) => {
  res.send("Welcome to Student Exam Portal");
});



app.post("/login", (req, res) => {
  const { username, role } = req.body;

  if (!username || !role) {
    return res.send("Username and role required");
  }

  req.session.user = {
    username,
    role,
  };





  res.cookie("lastRole", role);

  res.send("Login successful");
});




const isAuthenticated = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.send("Please login first");
  }
};





const isAdmin = (req, res, next) => {
  if (req.session.user.role === "admin") {
    next();
  } else {
    res.send("Access Denied: Admins only");
  }
};





app.get("/dashboard", isAuthenticated, (req, res) => {
  const user = req.session.user;
  res.send(`Welcome ${user.username}, you are logged in as ${user.role}`);
});




app.get("/admin", isAuthenticated, isAdmin, (req, res) => {
  res.send("Welcome to Admin Panel");
});





app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid"); 
    res.clearCookie("lastRole");    
    res.send("Logout successful");
  });
});




const PORT = 3000;
app.listen(PORT, () => {
   console.log(`server running on http://localhost:${PORT}`);
});
