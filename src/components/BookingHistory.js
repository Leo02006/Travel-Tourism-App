function BookingHistory() {
  return (
    <div style={{ padding: "20px", background: "white", margin: "20px" }}>
      <h2>Booking History</h2>

      <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
        <p><b>Booking ID:</b> BK101</p>
        <p><b>Package:</b> Goa Beach Package</p>
        <p><b>Status:</b> Confirmed</p>
      </div>

      <div style={{ border: "1px solid #ccc", padding: "10px" }}>
        <p><b>Booking ID:</b> BK102</p>
        <p><b>Package:</b> Manali Adventure Package</p>
        <p><b>Status:</b> Completed</p>
      </div>
    </div>
  );
}

export default BookingHistory;
