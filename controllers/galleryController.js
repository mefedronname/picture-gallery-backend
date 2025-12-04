
const { paintings } = require('./paintingController');

const getGalleryInfo = (req, res) => {
    res.json({
        totalPaintings: paintings.length,
        message: 'Добро пожаловать в нашу галерею!'
    });
};

module.exports = { getGalleryInfo };