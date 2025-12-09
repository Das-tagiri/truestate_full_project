const { MongoClient, ServerApiVersion } = require('mongodb');

let db = null;
let SALES = null;

async function connect(uri) {
  if (db) return;
  const client = new MongoClient(uri, {
    serverApi: ServerApiVersion.v1,
  });
  await client.connect();
  db = client.db('truestate');
  SALES = db.collection('sales');

  await SALES.createIndex({ customerName: 'text', phone: 'text' }, { name: 'text_search' });
  await SALES.createIndex({ date: 1 });
  await SALES.createIndex({ category: 1 });
  await SALES.createIndex({ region: 1 });
  await SALES.createIndex({ paymentMethod: 1 });

  console.log('Connected to MongoDB Atlas and indexes created');
}

function buildMongoQuery(q, filters) {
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

  if (filters) {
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
  }

  return and.length ? { $and: and } : {};
}

async function querySales(params) {
  const { q, filters = {}, sortBy, sortDir = 'desc', page = 1, pageSize = 10 } = params;

  const mongoQuery = buildMongoQuery(q, filters);

  let sortObj = { date: -1 };
  if (sortBy) {
    if (sortBy === 'date') sortObj = { date: sortDir === 'desc' ? -1 : 1 };
    else if (sortBy === 'quantity') sortObj = { quantity: sortDir === 'desc' ? -1 : 1 };
    else if (sortBy === 'customerName') sortObj = { customerName: sortDir === 'asc' ? 1 : -1 };
  }

  const skip = (page - 1) * pageSize;

  const cursor = SALES.find(mongoQuery).sort(sortObj).skip(skip).limit(pageSize);
  const data = await cursor.toArray();
  const total = await SALES.countDocuments(mongoQuery);

  return { total, page, pageSize, data };
}

module.exports = { connect, querySales };
