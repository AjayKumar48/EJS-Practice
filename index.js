const express = require("express");
const path = require("path");
const app = express();

const port = 8080;

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.get("/",(req,res) => {
    res.render("home.ejs")
});

app.get("/hello",(req,res) =>{
    res.send("Hello!");
});

app.get("/rollDice",(req,res) => {
    let diceVal = Math.floor(Math.random()*6)+1
    res.render("rollDice.ejs",{diceVal});
})

app.get("/ig/:username",(req,res) => {
    let { username } = req.params;
    let data = require("./instaData.json")
    const userdata = data[username];
    if(userdata){
        res.render("instagram.ejs",{userdata});
        console.log(userdata.post.image);
    }
    else{
        res.render("error.ejs");
    }
});


app.listen(port,() => {
    console.log(`listning on port ${port}`);
});
