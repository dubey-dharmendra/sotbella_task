import dotenv from 'dotenv'
dotenv.config()

import  express  from 'express'
import cors from 'cors'
import  connectDB from './db/connection.js'
import userRoute from './router/apiRoute.js';

const app = express();

app.use(cors({origin:'*'}));

app.use(express.json());
app.use('/uploads', express.static('uploads'));

const PORT = process.env.PORT || 8000;

connectDB()

app.use(userRoute)


app.get('/health',(req,res)=>{
    res.status(200).json({msg:'server is up and running'})
})



app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})