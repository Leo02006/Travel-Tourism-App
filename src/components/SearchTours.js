function SearchTours() {
  return (
    <div className="page">
      <h2>Search Tour Packages</h2>

      <div className="form-grid">
        <input type="text" placeholder="Destination" />
        <select>
          <option>Select Theme</option>
          <option>Beach</option>
          <option>Adventure</option>
          <option>Nature</option>
          <option>Cultural</option>
        </select>
        <button>Search</button>
      </div>

      <div className="tour-grid">
        <div className="tour-card">
          <h3>Goa Beach Package</h3>
          <p>4 Days / 3 Nights</p>
          <p><b>₹12,000</b></p>
          <button>Book Now</button>
        </div>

        <div className="tour-card">
          <h3>Manali Adventure</h3>
          <p>5 Days / 4 Nights</p>
          <p><b>₹15,000</b></p>
          <button>Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default SearchTours;
