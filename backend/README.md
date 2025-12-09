Backend service for the TruEstate Retail Sales Management System.

- Exposes `/api/sales` for filtered, sorted, paginated access to the sales dataset.
- Uses MongoDB Atlas (database `truestate`, collection `sales`).

Environment variables:
- `MONGO_URI`: MongoDB Atlas connection string
- `PORT`: HTTP port (default 4000)
