const express = require('express');
const cors = require('cors');
const app = express();
const estudiantesRoutes = require('./routes/estudiantesRoutes.js');
const profesoresRoutes = require('./routes/profesoresRoutes.js');   
const cursosRoutes = require('./routes/cursosRoutes.js');

//MIDDLEWARE -> FUNCIONES QUE SE EJECUTAN CADA VEZ QUE ES LLAMADA UNA RUTA
app.use(express.json()); //PARA QUE EL SERVIDOR PUEDA ENTENDER LOS DATOS EN FORMATO JSON EN EL BODY DE LAS PETICIONES
app.use(cors()); //PARA PERMITIR PETICIONES DESDE OTROS ORÍGENES (CORS)
app.get('/', (req, res) => {
    res.send('Hola, bienvenido a mi servidor Express!');
});

app.use('/estudiantes', estudiantesRoutes);
app.use('/profesores', profesoresRoutes);
app.use('/cursos', cursosRoutes);

app.listen(6500, () => {
    console.log('Servidor escuchando en el puerto 6500');
});
