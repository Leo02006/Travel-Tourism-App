function CancelBooking() {
  return (
    <div style={{ padding: "20px", background: "white", margin: "20px" }}>
      <h2>Cancel Booking</h2>

      <input type="text" placeholder="Enter Booking ID" />
      <br /><br />

      <p><b>Refund Amount:</b> ₹5,000</p>

      <button style={{ background: "red", color: "white", padding: "8px" }}>
        Cancel Booking
      </button>
    </div>
  );
}

export default CancelBooking;
