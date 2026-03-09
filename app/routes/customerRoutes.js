const express = require ('express')
const customerRouter = express.Router()
const{getCustomer,createCustomer,updateCustomer,deleteCustomer}=require("../controllers/customerController");
customerRouter.get('/getCustomer',getCustomer)
customerRouter.post('/addCustomer',createCustomer)
customerRouter.delete('/delCustomer/:id',deleteCustomer)
customerRouter.put('/updateCustomer/:id',updateCustomer)


module.exports = customerRouter