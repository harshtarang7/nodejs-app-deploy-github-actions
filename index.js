import express from 'express'

const app = express();
const PORT = process.env.PORT || 8080;

app.get('/',(req,res)=>{
    return res.json({
        msg:'hello from the server new '
    })
})

app.listen(PORT,'0.0.0.0',()=>{
    console.log(`SERVER IS RUNNING on V2 deploy`)
})