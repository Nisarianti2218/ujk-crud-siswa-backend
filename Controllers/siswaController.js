const db = require('../db');

exports.createSiswa = (req, res) => {
    const { kode_siswa, Nama_siswa, Alamat_siswa, Tgl_siswa, Jurusan_siswa } = req.body;
    db.query(
        'insert into data_siswa (kode_siswa, Nama_siswa, Alamat_siswa, Tgl_siswa, Jurusan_siswa) values (?, ?, ?, ?, ?)',
        [kode_siswa, Nama_siswa, Alamat_siswa, Tgl_siswa, Jurusan_siswa],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'berhasil ditambahkan', id: result.InsertId });
        }
    );
};

exports.getAllSiswa = (req, res) => {
    db.query('select * from data_siswa', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

exports.getSiswaById = (req, res) => {
    const { id } = req.params;
    db.query('select * from data_siswa where Kode_siswa  = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: 'tidak ditemukan' });
        res.json(result[0]);
    });
};

exports.updateSiswa = (req, res) => {
    const { id } = req.params;
    const { kode_siswa, Nama_siswa, Alamat_siswa, Tgl_siswa, Jurusan_siswa } = req.body;
    db.query(
        'update data_siswa set Kode_siswa=?, Nama_siswa=?, Alamat_siswa=?, Tgl_siswa=?, Jurusan_siswa=? where Kode_siswa=?',
        [kode_siswa, Nama_siswa, Alamat_siswa, Tgl_siswa, Jurusan_siswa, id],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'tidak ditemukan' });
            }
            res.json({ message: 'berhasil diupdate' });
        }
    );
};

exports.deleteSiswa = (req, res) => {
    const { id } = req.params;
    db.query('delete from data_siswa where Kode_siswa=?', [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'berhasil dihapus' });
    });
};
