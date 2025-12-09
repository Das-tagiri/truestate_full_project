export default function SortDropdown({ value, onChange }) {
  return (
    <div className="sort-dropdown">
      <label>Sort by:</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="date:desc">Date (Newest First)</option>
        <option value="quantity:desc">Quantity (High to Low)</option>
        <option value="customerName:asc">Customer Name (A–Z)</option>
      </select>
    </div>
  );
}
