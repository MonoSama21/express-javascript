const mysql =  require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'sys'
})

db.connect((err) => {
    if (err) {
        throw err;
    }  
    console.log('Conectado a la base de datos correctamente');
});

module.exports = db;