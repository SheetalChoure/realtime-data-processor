import React from "react";
import Dashboard from "./Dashboard";
import {useStreamData} from "./useStreamData";

function App(){
const data=useStreamData();

return(
<div style={{padding:"20px"}}>
<h2>Real Time Data Dashboard</h2>
<Dashboard data={data}/>
</div>
);
}

export default App;
