const { querySales } = require('../services/salesService');

function parseArrayParam(val) {
  if (!val) return undefined;
  if (Array.isArray(val)) return val;
  try {
    const parsed = JSON.parse(val);
    if (Array.isArray(parsed)) return parsed;
  } catch (e) {}
  return String(val).split(',').map((v) => v.trim()).filter(Boolean);
}

exports.getSales = async (req, res) => {
  try {
    const q = req.query.q || '';
    const page = parseInt(req.query.page, 10) || 1;
    const pageSize = parseInt(req.query.pageSize, 10) || 10;
    const sortBy = req.query.sortBy || 'date';
    const sortDir = req.query.sortDir || 'desc';

    const filters = {
      region: parseArrayParam(req.query.region),
      gender: parseArrayParam(req.query.gender),
      category: parseArrayParam(req.query.category),
      tags: parseArrayParam(req.query.tags),
      paymentMethod: parseArrayParam(req.query.paymentMethod),
      ageMin: req.query.ageMin ? Number(req.query.ageMin) : undefined,
      ageMax: req.query.ageMax ? Number(req.query.ageMax) : undefined,
      dateFrom: req.query.dateFrom,
      dateTo: req.query.dateTo
    };

    const result = await querySales({ q, filters, sortBy, sortDir, page, pageSize });
    res.json(result);
  } catch (err) {
    console.error('Error in getSales:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
