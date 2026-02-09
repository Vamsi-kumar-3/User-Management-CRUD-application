const mongoose=require('mongoose');
mongoose.connect("mongodb+srv://VK:XC8NrQgEp8SEyxFy@backend-practicec.bfrjsqq.mongodb.net/practice3");

const userSchema=new mongoose.Schema({
    image:String,
    email:String,
    name:String,

})

module.exports=mongoose.model("users",userSchema);