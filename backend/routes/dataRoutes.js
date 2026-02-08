import express from "express";
import {rateLimiter} from "../middleware/rateLimiter.js";
import {validateRequest} from "../middleware/validator.js";
import {addRecord,getRecords} from "../services/dataService.js";

const router=express.Router();

router.post("/data",rateLimiter,validateRequest,(req,res)=>{
const record=addRecord(req.body.value);
res.json({message:"Data added",record});
});

router.get("/data",(req,res)=>{
res.json(getRecords());
});

export default router;
