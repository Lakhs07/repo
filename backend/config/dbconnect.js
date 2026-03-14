const Mongoose = require('mongoose');

const dbconnect = async () =>{
    try{
        const conn = await Mongoose.connect(process.env.MONGODB_URL);
        console.log('Database Connected') ; 
    }
    catch(err){
        console.log('Error Occurred');
        console.log(err);
    }
};

module.exports = dbconnect ; 