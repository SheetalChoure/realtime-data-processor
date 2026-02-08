const dataStore=[];

export const addRecord=(value)=>{
const record={
id:Date.now(),
value,
time:new Date().toLocaleTimeString()
};
dataStore.push(record);
if(dataStore.length>5000)dataStore.shift();
return record;
};

export const getRecords=()=>dataStore;
