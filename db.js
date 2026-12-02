const MySQL = require('mysql2');

const db = MySQL.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_sekolah'
});

db.connect((err) => {
    if (err) throw err;
    console.log('koneksi database berhasil');
});

module.exports = db;