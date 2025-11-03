const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const db = require('./models');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

db.sequelize.sync()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    })
    .catch((err) => {
        console.error('Database sync error:', err);
    })

app.post('/buku', async(req, res) => {
    const data = req.body;
    try {
        const buku = await db.buku.create(data);
        res.status(201).json(buku);
    } catch (error) {
        res.send(err);
    }
});

app.get('/buku', async(req, res) => {
    try {
        const buku = await db.buku.findAll();
        res.send(buku);
    } catch (error) {
        res.send(Err);
    }
});