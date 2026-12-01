const db =  require('../models');
const Genre = db.Genre;
const Komik = db.Komik;

async function getAllGenre(req, res) {
    try {
        const genres = await Genre.findAll();
        return res.status(200).json(genres);
    } catch (error) {
        return res.status(500).json({message: error.message});
    }
}

async function create(req, res) {
    try {
        const {nama, deskripsi} = req.body;
        if (!nama) {
            return res.status(400).json({
                message: 'Nama genre harus diisi'
            });
        }
        const existingGenre = await Genre.findOne({ where: { nama }});
        if (existingGenre) {
            return res.status(400).json({ message: 'Genre sudah ada'});
        }

        const genre = await Genre.create({nama, deskripsi});
        return res.status(201).json({message: 'Genre berhasil ditambahkan',data: genre});
    }catch (error) {
        return res.status(500).json({message: error.message});
    }
}

