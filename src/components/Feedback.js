function Feedback() {
  return (
    <div className="page">
      <h2>User Feedback & Support</h2>

      <textarea
        rows="5"
        placeholder="Enter your feedback or query"
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "15px"
        }}
      ></textarea>

      <button>Submit Feedback</button>
    </div>
  );
}

export default Feedback;
