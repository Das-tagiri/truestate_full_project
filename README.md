Overview
A Retail Sales Management System implementing full-text search, multi-select filters, sorting, and server-side pagination on a structured sales dataset. The project follows the TruEstate SDE Intern assignment specification with a separate backend (API) and frontend (UI) and a documented architecture.

Tech Stack
Backend: Node.js, Express, MongoDB Atlas, MongoDB Node driver
Frontend: Next.js, React, Axios, CSS Modules / global CSS
Dev & Deployment: Git, npm, Vercel (frontend), Render/Railway (backend)

Search Implementation Summary
Full-text, case-insensitive search is implemented on Customer Name and Phone Number. The backend builds a MongoDB query using $text and regex predicates and combines search with filters and sorting. Search works in conjunction with multi-select filters and sorting and is preserved during pagination.

Filter Implementation Summary
Filters support:
- Multi-select: Customer Region, Gender, Product Category, Tags, Payment Method
- Range: Age (min/max), Date (from/to)
Filters are passed from the frontend as arrays/values via query parameters and combined on the backend as a single MongoDB query using $and and $in. Filters work independently and in combination and retain state while changing sort and page.

Sorting Implementation Summary
Sorting is supported on Date (default: newest first), Quantity, and Customer Name (A–Z). The frontend exposes a sorting dropdown; the selected sort field and direction are sent to the backend as query parameters. The backend translates this into a MongoDB sort object and applies it before pagination. Sorting always respects active search and filters.

Pagination Implementation Summary
Server-side pagination is implemented with a fixed page size of 10 items per page. The API accepts page and pageSize parameters, applies filters and sorting, and then uses skip and limit for pagination. The response includes total, page, pageSize, and data items. The frontend renders Next/Previous buttons and shows the current page and total pages while preserving active search, filter, and sort state.

Setup Instructions
1. Prepare MongoDB Atlas:
   - Create a free MongoDB Atlas cluster.
   - Create a database user and obtain the connection string.
   - Import the sales CSV into a database named `truestate` and collection `sales`.

2. Configure backend:
   - cd backend
   - Create a `.env` file:
     MONGO_URI=<your_mongodb_atlas_connection_string>
     PORT=4000
   - Install dependencies:
     npm install
   - Start backend:
     npm start

3. Configure frontend:
   - cd frontend
   - Create a `.env.local` file:
     NEXT_PUBLIC_API_URL=http://localhost:4000/api
   - Install dependencies:
     npm install
   - Start frontend:
     npm run dev
   - Open http://localhost:3000 in the browser.

4. Deploy:
   - Backend: Deploy `backend` folder to Render/Railway, set MONGO_URI and PORT env vars.
   - Frontend: Deploy `frontend` folder to Vercel, set NEXT_PUBLIC_API_URL to the deployed backend base URL (e.g. https://your-backend.onrender.com/api).
