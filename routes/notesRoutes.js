import express from "express";

const router = express.Router();

router.get("/", () => {
    console.log("Ruta get");
});

router.get("/:id", (req, res) => {
    console.log("Obtener nota por id");
});

router.post("/", (req, res) => {
    console.log(req.body);
    console.log("Creando nota");
});

router.delete("/:id", (req, res) => {
    console.log("Elimindando una nota");
});

export default router;