const mongoose=require('mongoose')
const customerschema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    contactInfo:{
       type:String
    },
    status:{
        type:String,
        default:"Active"
    }

});

module.exports=mongoose.model("Customer",customerschema)