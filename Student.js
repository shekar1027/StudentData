const express = require("express");
const router = express.Router();

var Student = require("../models/Student"); 

router.get("/", async (req, res) => {
    try {
        var stu = await Student.find();
        res.json(stu);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.post("/save", async (req, res) => {
    const stu = req.body;

    const s = new Student(stu); 
    await s.save();            

    res.json(s);                
});

module.exports = router;