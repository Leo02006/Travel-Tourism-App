function Tours() {
  return (
    <div className="page">
      <h2>Popular Tours</h2>

      <div className="tour-grid">
        <div className="tour-card">
          <h3>Kerala Backwaters</h3>
          <p>3 Days / 2 Nights</p>
          <p><b>₹10,500</b></p>
          <button>Book Now</button>
        </div>

        <div className="tour-card">
          <h3>Rajasthan Heritage</h3>
          <p>6 Days / 5 Nights</p>
          <p><b>₹18,000</b></p>
          <button>Book Now</button>
        </div>

        <div className="tour-card">
          <h3>Kashmir Paradise</h3>
          <p>5 Days / 4 Nights</p>
          <p><b>₹20,000</b></p>
          <button>Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default Tours;
