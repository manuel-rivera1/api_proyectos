import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const envPath = "./.env";
if (fs.existsSync(envPath)) {
  console.log(".env encontrado");
  console.log(fs.readFileSync(envPath, "utf8"));
} else {
  console.log(".env NO encontrado");
}

// Verifica que las variables de entorno se leen correctamente
console.log("PORT:", process.env.PORT);
console.log("MONGO_URI:", process.env.MONGO_URI);

const app = express();

//Middlewares
app.use(cors());
app.use(express.json());

//conexion a MongoDB Atlas 
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Conectado a MongoDB"))
  .catch(err => console.error("Error de conexión:", err));

// Definir el modelo de productos

const ProductSchema = new mongoose.Schema({
    nombre:  {type:String, required: true},
    precio:  {type:Number, required: true },
    estado:  {type:Boolean, required: true }
})

 const Proyecto = mongoose.model("Proyecto",ProductSchema)

 //METODOS HTTP

 app.get("/proyectos", async (req,res) => {
    const proyectos = await Proyecto.find();
    res.json(proyectos);
 })

 app.get("/proyectos/:id", async (req,res) => {
    const proyecto = await Proyecto.findById(req.params.id);
    res.json(proyecto);
 })

 app.post("/proyectos", async (req,res) => {
    const nuevoProyecto = new Proyecto(req.body);
    await nuevoProyecto.save();
    res.json(("Proyecto Guardado"))
 })

 app.put("/proyectos/:id", async (req,res) => {
   const ProyectoModificado = await Proyecto.findByIdAndUpdate(req.params.id, req.body,{new: true});
   res.json(ProyectoModificado)
 })

  app.delete("/proyectos/:id", async (req,res) => {
   await Proyecto.findByIdAndDelete(req.params.id);
   res.json("Proyecto eliminado")
 })

 app.listen(process.env.PORT, () => {
    console.log(`Escuchando por el puerto en: http://localhost:${process.env.PORT}`)
 })