// Build MongoDB query object from search + filters
function buildMongoQuery(q, filters = {}) {
  const and = [];

  if (q && q.trim()) {
    and.push({
      $or: [
        { $text: { $search: q } },
        { customerName: { $regex: q, $options: 'i' } },
        { phone: { $regex: q, $options: 'i' } }
      ]
    });
  }

  if (filters.region && filters.region.length) {
    and.push({ region: { $in: filters.region } });
  }
  if (filters.gender && filters.gender.length) {
    and.push({ gender: { $in: filters.gender } });
  }
  if (filters.category && filters.category.length) {
    and.push({ category: { $in: filters.category } });
  }
  if (filters.tags && filters.tags.length) {
    and.push({ tags: { $in: filters.tags } });
  }
  if (filters.paymentMethod && filters.paymentMethod.length) {
    and.push({ paymentMethod: { $in: filters.paymentMethod } });
  }

  if (filters.ageMin != null || filters.ageMax != null) {
    const ageQuery = {};
    if (filters.ageMin != null) ageQuery.$gte = Number(filters.ageMin);
    if (filters.ageMax != null) ageQuery.$lte = Number(filters.ageMax);
    and.push({ age: ageQuery });
  }

  if (filters.dateFrom || filters.dateTo) {
    const dateQuery = {};
    if (filters.dateFrom) dateQuery.$gte = new Date(filters.dateFrom);
    if (filters.dateTo) dateQuery.$lte = new Date(filters.dateTo);
    and.push({ date: dateQuery });
  }

  return and.length ? { $and: and } : {};
}

module.exports = { buildMongoQuery };
