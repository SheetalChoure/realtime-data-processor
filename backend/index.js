import express from "express";
import cors from "cors";
import dataRoutes from "./routes/dataRoutes.js";

const app=express();

app.use(cors());
app.use(express.json());
app.use("/api",dataRoutes);

const PORT=5000;
app.listen(PORT,()=>console.log("Server running on port "+PORT));
