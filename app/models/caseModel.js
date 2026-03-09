const mongoose=require('mongoose')
 const caseSchema=new mongoose.Schema({
       customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer"
    },
    assignedTo: {
        type: String
    },
    priority: {
        type: String,
        enum: ["Low", "Medium", "High"]
    },
    status: {
        type: String,
        default: "Open"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
 })

 module.exports=mongoose.model("case",caseSchema)