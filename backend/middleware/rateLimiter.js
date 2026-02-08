const store=new Map();

export const rateLimiter=(req,res,next)=>{
const ip=req.ip;
const limit=1000;
const windowMs=10000;
const now=Date.now();

if(!store.has(ip)){
store.set(ip,{count:1,startTime:now});
return next();
}

const data=store.get(ip);

if(now-data.startTime>windowMs){
data.count=1;
data.startTime=now;
return next();
}

if(data.count>=limit){
return res.status(429).json({error:"Too many requests"});
}

data.count++;
next();
};
