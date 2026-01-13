function AdminDashboard() {
  return (
    <div style={{ padding: "20px", background: "white", margin: "20px" }}>
      <h2>Admin Dashboard</h2>

      <h3>Manage Packages</h3>
      <ul>
        <li>Add Package</li>
        <li>Edit Package</li>
        <li>Delete Package</li>
      </ul>

      <h3>Pricing & Discounts</h3>
      <ul>
        <li>Update Price</li>
        <li>Apply Seasonal Discount</li>
      </ul>

      <h3>Inventory Management</h3>
      <p>Manage available seats and slots</p>
    </div>
  );
}

export default AdminDashboard;
