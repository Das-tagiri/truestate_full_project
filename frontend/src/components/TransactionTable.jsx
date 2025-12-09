export default function TransactionTable({ items }) {
  if (!items || items.length === 0) {
    return <div className="table-card">No results found.</div>;
  }

  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Category</th>
            <th>Tags</th>
            <th>Qty</th>
            <th>Final Amount</th>
            <th>Payment</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((row) => (
            <tr key={row._id}>
              <td>{row.date && (row.date.substring(0, 10))}</td>
              <td>{row.customerName}</td>
              <td>{row.phone}</td>
              <td>{row.region}</td>
              <td>{row.category}</td>
              <td>{Array.isArray(row.tags) ? row.tags.join(', ') : ''}</td>
              <td>{row.quantity}</td>
              <td>{row.finalAmount}</td>
              <td>{row.paymentMethod}</td>
              <td>{row.orderStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
