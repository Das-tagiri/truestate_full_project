import { useEffect, useState } from 'react';
import { fetchSales } from '../services/api';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import SortDropdown from '../components/SortDropdown';
import TransactionTable from '../components/TransactionTable';
import Pagination from '../components/Pagination';

export default function Home() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ sortBy: 'date', sortDir: 'desc' });
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ data: [], total: 0, page: 1, pageSize: 10 });
  const pageSize = 10;
  const [loading, setLoading] = useState(false);

  function handleSortChange(value) {
    const [sortBy, sortDir] = value.split(':');
    setSort({ sortBy, sortDir });
  }

  useEffect(() => {
    setPage(1);
  }, [query, filters, sort]);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const params = {
          q: query,
          page,
          pageSize,
          sortBy: sort.sortBy,
          sortDir: sort.sortDir,
        };

        if (filters.region && filters.region.length) params.region = JSON.stringify(filters.region);
        if (filters.gender && filters.gender.length) params.gender = JSON.stringify(filters.gender);
        if (filters.category && filters.category.length) params.category = JSON.stringify(filters.category);
        if (filters.paymentMethod && filters.paymentMethod.length) params.paymentMethod = JSON.stringify(filters.paymentMethod);
        if (filters.tags && filters.tags.length) params.tags = JSON.stringify(filters.tags);
        if (filters.ageMin) params.ageMin = filters.ageMin;
        if (filters.ageMax) params.ageMax = filters.ageMax;
        if (filters.dateFrom) params.dateFrom = filters.dateFrom;
        if (filters.dateTo) params.dateTo = filters.dateTo;

        const data = await fetchSales(params);
        setResult(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [query, filters, sort, page]);

  return (
    <div className="page">
      <header className="page-header">
        <h1>Retail Sales Management</h1>
      </header>
      <main className="layout">
        <aside className="sidebar">
          <FilterPanel onChange={setFilters} />
        </aside>
        <section className="content">
          <div className="toolbar">
            <SearchBar value={query} onChange={setQuery} />
            <SortDropdown value={`${sort.sortBy}:${sort.sortDir}`} onChange={handleSortChange} />
          </div>

          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <>
              <TransactionTable items={result.data} />
              <Pagination
                page={result.page}
                pageSize={result.pageSize}
                total={result.total}
                onPageChange={setPage}
              />
            </>
          )}
        </section>
      </main>
    </div>
  );
}
