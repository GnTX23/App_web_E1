import { Schema, model } from "mongoose"; //schema es el esqueleto de una tabla, y model la tabla
const EsquemaALumnos = new Schema({ //Esquema de la tabla alumnos
    nombre: String,
    calificacion: Number,
    materia: String,
}); //Esqueleto o Campos de una tabla, en este caso la tabla alumnos con los campos nombre, calificacion y materia  

export const TablaAlumnos = new model('Tabla de alumnos reprobados', EsquemaALumnos); //Crear la tabla de alumnos reprobados con el esquema definido

