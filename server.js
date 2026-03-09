import exprees from "express";
import router from "./routes/notesRoutes.js";
import dotenv from "dotenv"

dotenv.config();

const app = exprees();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(exprees.json())
app.use("/notas", router);

app.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:" + PORT);
});