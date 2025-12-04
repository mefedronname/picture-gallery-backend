const logger = (req, res, next) => {
    const time = new Date().toLocaleString('ru-RU');
    console.log(`${time} - ${req.method} request to ${req.originalUrl}`);
    next();
};

module.exports = logger;