function Register() {
  return (
    <div style={{ padding: "20px", background: "white", margin: "20px" }}>
      <h2>Register</h2>

      <input type="text" placeholder="Full Name" /><br /><br />
      <input type="email" placeholder="Email" /><br /><br />
      <input type="password" placeholder="Password" /><br /><br />
      <input type="password" placeholder="Confirm Password" /><br /><br />

      <button>Register</button>
    </div>
  );
}

export default Register;
