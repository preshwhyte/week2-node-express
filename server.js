require("dotenv").config()

const express= require("express")
const app=express()
const Port=process.env.Port

app.use(express.json())


app.get('/', (req, res)=>{
    res.send("My Week 2 API!")
})

app.post('/user', (req, res) => {
    const {name, email}= req.body;
    if (!name || !email) return res.status(400).json({error:"Missing field"});
    res.status(201).json({message:"Hello", name })

})

app.get('/user/:id',(req, res)=>{
    const id=req.params.id;
    console.log(id)
    res.send(id)
})

app.listen(Port,()=>{
    console.log("I am listening")
})