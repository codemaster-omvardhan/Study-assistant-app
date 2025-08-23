import express from "express";
import cors from "cors";
import summarizeRoute from "./routes/summarize.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/summarize", summarizeRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
