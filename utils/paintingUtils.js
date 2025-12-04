const applySearch = (paintings, searchTerm) => {
    if (!searchTerm) return paintings;
    return paintings.filter(p =>
        p.title.toLowerCase().includes(searchTerm) ||
        p.artist.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm)
    );
};

const applyFilters = (paintings, filters) => {
    let result = [...paintings];

    if (filters.genre) {
        const term = filters.genre.toLowerCase();
        result = result.filter(p =>
            p.genre.some(g => g.toLowerCase().includes(term))
        );
    }

    if (filters.featured !== undefined) {
        const isFeatured = filters.featured === 'true';
        result = result.filter(p => p.isFeatured === isFeatured);
    }

    if (filters.minYear !== undefined) {
        result = result.filter(p => p.year >= filters.minYear);
    }
    if (filters.maxYear !== undefined) {
        result = result.filter(p => p.year <= filters.maxYear);
    }

    if (filters.minPrice !== undefined) {
        result = result.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
        result = result.filter(p => p.price <= filters.maxPrice);
    }

    return result;
};

const applySorting = (paintings, sortBy, sortOrder) => {

    if (!sortBy) return paintings;

    const sorted = [...paintings];

    const order = sortOrder === 'desc' ? -1 : 1;

    sorted.sort((a, b) => {
        let valueA = a[sortBy];
        let valueB = b[sortBy];

        if (typeof valueA === 'undefined' && sortBy.includes('.')) {
            const keys = sortBy.split('.');
            valueA = keys.reduce((obj, key) => obj?.[key], a);
            valueB = keys.reduce((obj, key) => obj?.[key], b);
        }
ий
        if (typeof valueA === 'string' && typeof valueB === 'string') {
            valueA = valueA.toLowerCase();
            valueB = valueB.toLowerCase();
        }

        if (valueA < valueB) return -1 * order;
        if (valueA > valueB) return 1 * order;
        return 0;
    });

    return sorted;
};
const applyPagination = (paintings, page, limit) => {
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    if (isNaN(pageNum) || isNaN(limitNum) || pageNum < 1 || limitNum < 1) {
        return { data: paintings, pagination: { currentPage: 1, totalPages: 1, itemsPerPage: paintings.length, totalItems: paintings.length, hasNextPage: false, hasPrevPage: false } };
    }

    const totalItems = paintings.length;
    const totalPages = Math.ceil(totalItems / limitNum);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    return {
        data: paintings.slice(startIndex, endIndex),
        pagination: {
            currentPage: pageNum,
            totalPages,
            itemsPerPage: limitNum,
            totalItems,
            hasNextPage: pageNum < totalPages,
            hasPrevPage: pageNum > 1
        }
    };
};

module.exports = { applySearch, applyFilters, applyPagination };