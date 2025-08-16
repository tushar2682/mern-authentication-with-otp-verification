import express from 'express';
import 'dotenv/config'
import userRoutes from './routes/userRoutes.js';
import connectdb from "./database/Db.js"

const app = express();

const PORT = process.env.PORT || 5000;
app.use(express.json());

app.use('/',userRoutes)


https://localhost:5000/user/register


app.listen(PORT, () => {
    connectdb();
    console.log(`Server is running on port ${PORT}`);
})