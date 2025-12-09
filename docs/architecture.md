# Architecture - TruEstate Retail Sales Management System

## Backend Architecture
- **Framework**: Node.js + Express
- **Database**: MongoDB Atlas (free tier)
- **Entry Point**: `backend/src/index.js`
- **Modules**:
  - `routes/salesRoutes.js`: Defines `/api/sales` GET endpoint.
  - `controllers/salesController.js`: Parses query parameters (search, filters, sorting, pagination), converts to a typed filter object, and calls the service.
  - `services/salesService.js`: Handles MongoDB connection, builds MongoDB query objects from filters, and executes filtered, sorted, paginated queries.
  - `utils/queryUtils.js`: Contains reusable query-building helpers (currently inlined for simplicity).

### Data Model (MongoDB)
Each document in the `sales` collection represents a transaction with fields:

- Customer: customerId, customerName, phone, gender, age, region, customerType
- Product: productId, productName, brand, category, tags (array of strings)
- Sales: quantity, pricePerUnit, discountPercentage, totalAmount, finalAmount
- Operational: date (ISO Date), paymentMethod, orderStatus, deliveryType, storeId, storeLocation, salespersonId, employeeName

### Data Flow (Backend)
1. Client calls `GET /api/sales` with query params: `q`, `region`, `gender`, `category`, `tags`, `paymentMethod`, `ageMin`, `ageMax`, `dateFrom`, `dateTo`, `sortBy`, `sortDir`, `page`, `pageSize`.
2. Controller converts query strings to arrays/numbers as needed and passes them to `querySales`.
3. `querySales` builds a MongoDB filter using `$and`, `$in`, and range operators (`$gte`, `$lte`) as well as optional `$text` and regex for search.
4. A `sort` object is built for MongoDB based on `sortBy` and `sortDir`.
5. MongoDB applies filter and sort, then uses `skip` and `limit` for pagination.
6. The result and total count are returned to the client as JSON.

---

## Frontend Architecture
- **Framework**: Next.js (pages router) + React
- **Entry Page**: `frontend/src/pages/index.jsx`
- **Modules**:
  - `components/SearchBar.jsx`: Controlled text input for full-text search.
  - `components/FilterPanel.jsx`: Multi-select filters (regions, genders, categories, tags, payment methods), age range, date range.
  - `components/SortDropdown.jsx`: Dropdown to choose sort field and direction.
  - `components/TransactionTable.jsx`: Table view of paginated sales records.
  - `components/Pagination.jsx`: Next/Previous controls and page indicators.
  - `services/api.js`: Axios wrapper for the `/api/sales` endpoint.
  - `styles/globals.css`: Basic layout and styling, aligned with the provided Figma structure.

### Data Flow (Frontend)
1. The main page holds React state for `query`, `filters`, `sort`, and `page`.
2. Whenever the user updates the search, filters, sort order, or page, a `useEffect` triggers a call to `fetchSales` from `services/api.js`.
3. The API call sends all parameters as query params to the backend.
4. The backend responds with `{ total, page, pageSize, data }`, which the frontend stores and renders in the table.
5. Pagination controls send new `page` values while maintaining filters, search, and sort.

---

## Folder Structure
- `backend/`: Express API server for sales data.
- `frontend/`: Next.js application implementing the UI.
- `docs/`: Architecture and documentation.
- `README.md`: Assignment-specific overview and implementation details.

---

## Module Responsibilities Summary
- **Backend controllers**: HTTP-level concerns (parse input, validation, error handling).
- **Backend services**: Business logic and data access; know how to query MongoDB based on logical filters.
- **Frontend components**: Stateless or minimally stateful UI units, re-usable across pages.
- **Frontend page**: Orchestrates global state and composes components into a layout reflecting the Figma design.
