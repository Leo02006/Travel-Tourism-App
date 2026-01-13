function Booking() {
  return (
    <div style={{ padding: "20px", background: "white", margin: "20px" }}>
      <h2>Book Package</h2>

      <label>Package Name</label><br />
      <select>
        <option>Goa Beach Package</option>
        <option>Manali Adventure Package</option>
      </select>
      <br /><br />

      <label>Travel Date</label><br />
      <input type="date" />
      <br /><br />

      <label>Number of Persons</label><br />
      <input type="number" />
      <br /><br />

      <label>Name</label><br />
      <input type="text" placeholder="Your Name" />
      <br /><br />

      <button>Confirm Booking</button>

      <p style={{ marginTop: "15px", color: "green" }}>
        Booking ID will be generated after confirmation
      </p>
    </div>
  );
}

export default Booking;
