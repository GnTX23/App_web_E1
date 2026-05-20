import { TablaAlumnos } from "../models/alumnos.model.js"; //Importar la tabla de alumnos reprobados

TablaAlumnos.create({
    nombre : "Toromax",
    calificacion : 5,
    materia : "Matemáticas"
})

export const test = () => console.log("Si se está llamando el controlador correctamente"); //test para saber si se están enviando los datos a la DB
