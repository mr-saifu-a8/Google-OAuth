const express = require("express");
const app = express();
const passport = require("passport");
const session = require("express-session");
require("../auth/google");

// Session setup

app.use(
  session({
    secret: "mysecret",
    resave: false,
    saveUninitialized: true,
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
  res.send('<a href="auth/google">Login with google</a>');
});

app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  function (req, res) {
    // Successful authentication, redirect to profile.
    res.redirect("/profile");
    
  },
);

app.get("/profile", (req, res) => {
  if (!req.isAuthenticated()) return res.redirect("/");
  console.log(req.user);
const { name, picture } = req.user._json;

res.send(`
  <h1>Welcome ${name}</h1>
  <img src="${picture}" 
       style="border-radius:50%; width:150px;" />
`);


  
});

module.exports = app;
