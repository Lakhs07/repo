const dotenv = require('dotenv').config();

const {errorHandler , notFound} = require('./middleware/errorhandler');

const express = require('express');
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 4000 ;

const dbconnect = require('./config/dbconnect')
dbconnect();

const authRouter = require('./routes/authroutes');

app.use(express.urlencoded({extended : true}));

app.use('/api/user' , authRouter) ; 


app.use('/' , (req , res) =>{
   res.send('Hello from Server');
});


app.use(errorHandler);
app.use(notFound);

app.listen(PORT , () =>{
    console.log(`Server is running at ${PORT}`);
});
