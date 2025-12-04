const { ERROR_TYPES, sendError } = require('../utils/errors');

const validateQueryParams = (req, res, next) => {
    const { page, limit, minYear, maxYear, minPrice, maxPrice } = req.query;

    const numParams = { page, limit, minYear, maxYear, minPrice, maxPrice };
    for (const [key, value] of Object.entries(numParams)) {
        if (value !== undefined) {
            const num = parseInt(value, 10);
            if (isNaN(num)) {
                return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр '${key}' должен быть числом`);
            }
        }
    }

if (minYear && maxYear && parseInt(minYear) > parseInt(maxYear)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `'minYear' не может быть больше 'maxYear'`);
    }
    if (minPrice && maxPrice && parseFloat(minPrice) > parseFloat(maxPrice)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `'minPrice' не может быть больше 'maxPrice'`);
    }

    next();
};

module.exports = validateQueryParams;