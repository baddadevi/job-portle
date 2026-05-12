const express = require("express");

const path = require("path");

const app = express();

// Static Files

app.use(express.static(__dirname));

// Home Page

app.get("/", function(req, res){

    res.sendFile(path.join(__dirname, "index.html"));

});

// Login Page

app.get("/login", function(req, res){

    res.sendFile(path.join(__dirname, "login.html"));

});

// Register Page

app.get("/register", function(req, res){

    res.sendFile(path.join(__dirname, "register.html"));

});

// Dashboard Page

app.get("/dashboard", function(req, res){

    res.sendFile(path.join(__dirname, "dashboard.html"));

});

// Start Server

const PORT = 3000;

app.listen(PORT, function(){

    console.log(`Server Started at http://localhost:${PORT}`);

});