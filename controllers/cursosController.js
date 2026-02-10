const db = require('../database/conexion.js');

class CursosController {

    constructor() {

    }

    consultar(req, res) {
        try {
            db.query(`SELECT * FROM cursos`, 
                (err, rows) =>{
                    if (err) {
                        res.status(400).send(err);
                    }
                    res.status(200).json(rows);
                });
        } catch (err) {
            res.status(500).send(err.message);
        }
    }

    consultarDetalle(req, res){
        const { id } = req.params;
        try {
            db.query(`SELECT * FROM cursos WHERE id = ?`, [id], 
                (err, rows) =>{
                    if (err) {
                        res.status(400).send(err);
                    }
                    res.status(200).json(rows[0]);  //con rows[0] enviamos solo el primer resultado, que es el que corresponde al ID solicitado
                });
        } catch (err) {
            res.status(500).send(err.message);
        }
    }

    ingresar(req, res){
        try {  
            const { nombre, descripcion, profesor_id } = req.body;
            db.query(`INSERT INTO sys.cursos
                    (id, nombre, descripcion, profesor_id)
                    VALUES(NULL, ?, ?, ?);`,
                    [nombre, descripcion, profesor_id], (err, rows) => {
                    if (err) {
                        res.status(400).send(err.message);
                    }
                    else {
                        res.status(201).json({ id: rows.insertId });
                    }
                    
            });
        } catch (err) {
            res.status(500).send(err.message);
        }
    }

    actualizar(req, res){
        const { id } = req.params;
        try {
            const { nombre, descripcion, profesor_id } = req.body;
            db.query(`UPDATE cursos
            SET nombre=?, descripcion=?, profesor_id=?
            WHERE id=?;`, 
                [nombre, descripcion, profesor_id, id], (err, rows) =>{
                    if (err) {
                        res.status(400).send(err);
                    }
                    if (rows.affectedRows === 1){
                        res.status(201).json({ respuesta: 'Curso actualizado correctamente con ID ' + id });
                    }
                });
        } catch (err) {
            res.status(500).send(err.message);
        }
    }

    borrar(req, res){
        const { id } = req.params;
        try {
            db.query(`DELETE FROM cursos WHERE id=?;`,
                [id], (err, rows) =>{
                    if (err) {
                        res.status(400).send(err);
                    }
                    if (rows.affectedRows === 1){
                        res.status(201).json({ respuesta: 'Curso con ID ' + id + ' borrado correctamente' });
                    }
                });
        } catch (err) {
            res.status(500).send(err.message);
        }
    }

    asociarEstudiante(req, res){
        try {  
            const { curso_id, estudiante_id } = req.body;
            db.query(`INSERT INTO cursos_estudiantes
                    (curso_id, estudiante_id)
                    VALUES(?, ?);`,
                    [curso_id, estudiante_id], (err, rows) => {
                    if (err) {
                        res.status(400).send(err.message);
                    }
                    else {
                        res.status(201).json({ respuesta: "Estudiante asociado correctamente al curso" });
                    }
                    
            });
        } catch (err) {
            res.status(500).send(err.message);
        }
    }

}


// Exportamos una instancia de la clase para usarla en las rutas
module.exports = new CursosController();