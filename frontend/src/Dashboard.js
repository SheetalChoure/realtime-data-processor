import React from "react";

const Dashboard=({data})=>{
return(
<div>
{data.map((item,i)=>(
<div key={i}>
{item.value} - {item.time}
</div>
))}
</div>
);
};

export default Dashboard;
