//CONEXION A BASE DE DATOS, LIBRERIAS Y CONTROLADORES EN APP.JS, !!SIEMPRE!!


import express from 'express'; //Libreria para crear el servidor y manejar rutas
import mongoose from 'mongoose'; //Libreria para conectar con MongoDB
import cors from 'cors'; //Libreria para permitir solicitudes de diferentes dominios (seguridad en el servidor)
import dotenv from 'dotenv'; //Libreria para cargar variables de entorno desde un archivo .env
import { test } from './backend/controllers/alumnos.controller.js'; //Importar el controlador de alumnos para verificar la conexión a la base de datos

//CONEXION A BASE DE DATOS 

dotenv.config(); //Cargar las variables de entorno desde el archivo .env    
mongoose.connect(process.env.url_bd) //Conexión a la base de datos usando la URL del archivo .env

//mensajes de conexión a la base de datos
.then(() => console.log('Conexión a la base de datos exitosa')) //Mensaje de éxito si la conexión es exitosa
.catch (error => console.error('Error al conectar a la base de datos:', error)); //Mensaje de error si la conexión falla

//crear servidor local
const app = express(); //Crear un servidr con express
app.use(cors()); //Seguridad en el servidor para permitir solicitudes de diferentes dominios
app.listen(4000, () => console.log('Servidor escuchando en el puerto 4000')); //Iniciar el servidor en el puerto 4000 y mostrar un mensaje en la consola

test(); //Llamar a la función test para verificar que se están enviando los datos a la base de datos