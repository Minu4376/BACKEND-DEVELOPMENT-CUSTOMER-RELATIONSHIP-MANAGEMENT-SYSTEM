const cases = require("../models/caseModel")

const getCase = async (req, res) => {
     const c = await cases.find().populate("customerId");
    res.json(c);
}


const createCase = async (req, res) => {
    try {

        const newCases = new cases(req.body)
        const savedCase = newCases.save()
        res.status(201).json(savedCase)
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}


const updatecase = async (req, res) => {
 try {
        const updatedCases = await cases.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedCases) {
            return res.status(404).json({ message: "Customer not found" });
        }
        res.status(201).json(updatedCases);
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}

const deleteCase = async (req, res) => {
        try {
        const deletedCases = await cases.findByIdAndDelete(req.params.id);

        if (!deletedCases) {
            return res.status(404).json({ message: "cases not found" });
        }

        res.status(200).json({ message: "cases deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


module.exports={getCase,createCase,updatecase,deleteCase}