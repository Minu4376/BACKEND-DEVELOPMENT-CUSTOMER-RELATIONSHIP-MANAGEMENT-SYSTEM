const Customer = require("../models/customerModel");
const getCustomer = async (req, res) => {
    const customers = await Customer.find();
    res.json(customers);
}


const createCustomer = async (req, res) => {
    try {
        const newCustomer = new Customer({
            name: req.body.name,
            contactInfo: req.body.contactInfo,
            status: req.body.status,

        });
        const savedCustomer = await newCustomer.save();
        res.status(201).json(savedCustomer);
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}


const updateCustomer = async (req, res) => {
    try {
        const updatedCustomer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedCustomer) {
            return res.status(404).json({ message: "Customer not found" });
        }
        res.status(201).json(updatedCustomer);
    } catch (error) {
        res.status(400).json({ message: error.message });

    }

}


const deleteCustomer=async(req,res)=>{
        try {
        const deletedCustomer = await Customer.findByIdAndDelete(req.params.id);

        if (!deletedCustomer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.status(200).json({ message: "Customer deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports={getCustomer,createCustomer,updateCustomer,deleteCustomer}