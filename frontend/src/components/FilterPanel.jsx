import { useState } from 'react';

const REGION_OPTIONS = ['North', 'South', 'East', 'West', 'Central'];
const GENDER_OPTIONS = ['Male', 'Female', 'Other'];
const CATEGORY_OPTIONS = ['Electronics', 'Furniture', 'Clothing', 'Grocery'];
const PAYMENT_OPTIONS = ['Card', 'Cash', 'UPI', 'NetBanking'];
const TAG_OPTIONS = ['new', 'popular', 'sale', 'clearance', 'discount', 'seasonal'];

export default function FilterPanel({ onChange }) {
  const [state, setState] = useState({
    region: [],
    gender: [],
    category: [],
    paymentMethod: [],
    tags: [],
    ageMin: '',
    ageMax: '',
    dateFrom: '',
    dateTo: ''
  });

  function toggleArrayField(field, value) {
    const current = state[field] || [];
    const exists = current.includes(value);
    const next = exists ? current.filter((v) => v !== value) : [...current, value];
    const updated = { ...state, [field]: next };
    setState(updated);
    onChange(updated);
  }

  function updateField(field, value) {
    const updated = { ...state, [field]: value };
    setState(updated);
    onChange(updated);
  }

  return (
    <div className="filter-panel">
      <h3>Filters</h3>

      <div className="filter-group">
        <div className="filter-label">Region</div>
        {REGION_OPTIONS.map((r) => (
          <label key={r}>
            <input
              type="checkbox"
              checked={state.region.includes(r)}
              onChange={() => toggleArrayField('region', r)}
            />
            <span>{r}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <div className="filter-label">Gender</div>
        {GENDER_OPTIONS.map((g) => (
          <label key={g}>
            <input
              type="checkbox"
              checked={state.gender.includes(g)}
              onChange={() => toggleArrayField('gender', g)}
            />
            <span>{g}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <div className="filter-label">Category</div>
        {CATEGORY_OPTIONS.map((c) => (
          <label key={c}>
            <input
              type="checkbox"
              checked={state.category.includes(c)}
              onChange={() => toggleArrayField('category', c)}
            />
            <span>{c}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <div className="filter-label">Payment</div>
        {PAYMENT_OPTIONS.map((p) => (
          <label key={p}>
            <input
              type="checkbox"
              checked={state.paymentMethod.includes(p)}
              onChange={() => toggleArrayField('paymentMethod', p)}
            />
            <span>{p}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <div className="filter-label">Tags</div>
        {TAG_OPTIONS.map((t) => (
          <label key={t}>
            <input
              type="checkbox"
              checked={state.tags.includes(t)}
              onChange={() => toggleArrayField('tags', t)}
            />
            <span>{t}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <div className="filter-label">Age Range</div>
        <div className="range-inputs">
          <input
            type="number"
            placeholder="Min"
            value={state.ageMin}
            onChange={(e) => updateField('ageMin', e.target.value)}
          />
          <input
            type="number"
            placeholder="Max"
            value={state.ageMax}
            onChange={(e) => updateField('ageMax', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <div className="filter-label">Date Range</div>
        <div className="range-inputs">
          <input
            type="date"
            value={state.dateFrom}
            onChange={(e) => updateField('dateFrom', e.target.value)}
          />
          <input
            type="date"
            value={state.dateTo}
            onChange={(e) => updateField('dateTo', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
