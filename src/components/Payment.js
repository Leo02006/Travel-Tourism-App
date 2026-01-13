function Payment() {
  return (
    <div className="page">
      <h2>Payment Gateway</h2>

      <div className="form-grid">
        <select>
          <option>Select Payment Method</option>
          <option>UPI</option>
          <option>Debit Card</option>
          <option>Credit Card</option>
          <option>Net Banking</option>
        </select>

        <input type="text" placeholder="Card / UPI ID" />
        <input type="password" placeholder="CVV / PIN" />
      </div>

      <button>Pay Now</button>
    </div>
  );
}

export default Payment;
