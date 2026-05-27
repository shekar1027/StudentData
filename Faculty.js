var express=require("express");
var Faculty = require("../models/Faculty");

var router=express.Router();
router.get("/",async(req,res)=>{
    var Fac=await Faculty.find();
    res.json(Fac);
    // res.send("This is my Faculty router")
});

router.get("/:id",async(req,res)=>{
    var Fac = await Faculty.findById(req.params.id);
    res.json(Fac);
})
router.post("/save", async (req, res) => {
    const fac = req.body;

    const f = new Faculty(fac);
    await f.save();             

    res.json(f);                
});
module.exports=router;