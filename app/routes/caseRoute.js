const express=require("express")
const caseRouter=express.Router()
const {getCase,createCase,updatecase,deleteCase}=require("../controllers/casecontroller")
caseRouter.get('/getCase',getCase)
caseRouter.post('/addCase',createCase)
caseRouter.delete('/deleteCase/:id',deleteCase)
caseRouter.put('/updatecase/:id',updatecase)


module.exports = caseRouter