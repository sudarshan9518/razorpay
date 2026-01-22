const mongoose = require("mongoose")


async function connectDB(){

try{
   await  mongoose.connect(process.env.MONGODB)
   console.log("connect mongoDB");
   

}
catch(e){
    console.log("error ", e);
    //process.exit(1);
    
}
}

module.exports  = connectDB;