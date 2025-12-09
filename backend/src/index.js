require('dotenv').config();
const express = require('express');
const cors = require('cors');
const salesRoutes = require('./routes/salesRoutes');
const { connect } = require('./services/salesService');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('MONGO_URI is not set. Please configure it in .env');
  process.exit(1);
}

app.use('/api/sales', salesRoutes);
const adminRoutes = require('./routes/adminRoutes');
app.use('/admin', adminRoutes);

(async () => {
  await connect(MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
  });
})();
