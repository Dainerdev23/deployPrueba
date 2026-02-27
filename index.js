import express from 'express'
import cors from 'cors'
import dotenv  from 'dotenv'

const app = express();
dotenv.config();

app.use(express.json());
app.use(cors())

app.get('/healt', (req,res)=>{
    res.send({ message:' servidor corriendo correctamente'})
})

app.get('/nose', (req,res)=>{
    res.status(200).json({
        message:'solo se que nada se pero si se quien sabe'
    })
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log('server ruuning in the port 3000');
    
})