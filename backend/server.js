const express = require("express");
const app = express();
const port = 5001;

app.get("/login",(req,res)=>{
    res.send("Olá Servidor teste OK")
});

app.get("/menu", (req,res) => {
    res.send("Seja bem-vindo ao sistema")
});

app.get("/sistema", (req,res) =>{
    res.send("Página sobre")
});

app.get("/contato", (req,res) =>{
    res.send("Página contato")
});


app.listen(port, ()=>{
    console.log(`Servidor Rodando http://localhost:${port}`)
})
