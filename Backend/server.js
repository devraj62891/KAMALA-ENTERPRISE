const app=require('./app');
const dotenv=require('dotenv');

dotenv.config();
const PORT=process.env.PORT;

app.listen(PORT||2000,()=>{
    console.log(`server is running at port ${PORT}`);
})