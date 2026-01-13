function AdminLogin() {
  return (
    <div style={{ padding: "20px", background: "white", margin: "20px" }}>
      <h2>Admin Login</h2>

      <input type="text" placeholder="Admin Username" />
      <br /><br />

      <input type="password" placeholder="Password" />
      <br /><br />

      <button>Login</button>
    </div>
  );
}

export default AdminLogin;
