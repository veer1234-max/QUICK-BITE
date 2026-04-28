import 'dotenv/config';import express from 'express';import cors from 'cors';import fs from 'fs';import {connectDB} from './config/db.js';import userRouter from './routes/userRoute.js';import foodRouter from './routes/foodRoute.js';import cartRouter from './routes/cartRoute.js';import orderRouter from './routes/orderRoute.js';
const app=express();const port=process.env.PORT||4000;if(!fs.existsSync('uploads'))fs.mkdirSync('uploads');
app.use(express.json());app.use(cors({origin:[process.env.FRONTEND_URL,process.env.ADMIN_URL,'http://localhost:5173','http://localhost:5174'].filter(Boolean),credentials:true}));app.use('/images',express.static('uploads'));
app.use('/api/user',userRouter);app.use('/api/food',foodRouter);app.use('/api/cart',cartRouter);app.use('/api/order',orderRouter);app.get('/',(_,res)=>res.send('QuickBite API is running'));
connectDB().then(()=>app.listen(port,()=>console.log(`Server running on ${port}`)));
