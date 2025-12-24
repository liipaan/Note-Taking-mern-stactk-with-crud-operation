import express from "express";
import connectDB from "./config/Db.js";
import dotenv from "dotenv";
import cors from "cors";
import NoteRoute from "./routes/note.route.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use("/api/notes",NoteRoute);
app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});

