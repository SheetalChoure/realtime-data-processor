export const validateRequest=(req,res,next)=>{
if(!req.body||!req.body.value){
return res.status(400).json({error:"Value is required"});
}
if(typeof req.body.value!=="string"){
return res.status(400).json({error:"Value must be string"});
}
next();
};
