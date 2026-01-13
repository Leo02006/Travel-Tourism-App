function BookingStatus() {
  return (
    <div style={{ padding: "20px", background: "white", margin: "20px" }}>
      <h2>Check Booking Status</h2>

      <input
        type="text"
        placeholder="Enter Booking ID"
      />
      <br /><br />

      <button>Check Status</button>
    </div>
  );
}

export default BookingStatus;
