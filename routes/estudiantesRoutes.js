const express = require('express');
const router = express.Router();
const estudiantesController = require('../controllers/estudiantesController.js');

router.get('/', estudiantesController.consultar);

router.post('/', estudiantesController.ingresar);


router.route("/:id")
    .get(estudiantesController.consultarDetalle)
    .put(estudiantesController.actualizar)
    .delete(estudiantesController.borrar);


module.exports = router;

//router.get('/:id', (req, res) => {
//    res.json({ msg: 'Consulta de un estudiante' });
//});

//router.put('/:id', (req, res) => {
//    res.json({ msg: 'Actualizar estudiante' });
//});

//router.delete('/:id', (req, res) => {
//    res.json({ msg: 'Eliminar estudiante' });
//});






