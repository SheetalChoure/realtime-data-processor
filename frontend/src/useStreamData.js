import {useEffect,useState} from "react";

export const useStreamData=()=>{
const [data,setData]=useState([]);

useEffect(()=>{
const interval=setInterval(async()=>{
try{
const value="Record "+Math.floor(Math.random()*10000);

await fetch("http://localhost:5000/api/data",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({value})
});

const res=await fetch("http://localhost:5000/api/data");
const result=await res.json();

setData(Array.isArray(result)?result:[]);
}catch(e){
console.log(e);
setData([]);
}
},500);

return()=>clearInterval(interval);
},[]);

return data;
};
