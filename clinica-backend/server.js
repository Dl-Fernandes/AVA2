require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes.js");
const consultaRoutes = require("./routes/consultaRoutes.js");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/consultas", consultaRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Banco conectado com sucesso!"))
    .catch((err) => console.error("Erro ao conectar ao banco:", err));

app.get("/", (req, res) => {
    res.send("Bem-vindo à API da Clínica!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});