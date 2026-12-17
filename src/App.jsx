function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🩺 Health Buddy AI</h1>

      <p>Welcome to your FYP project</p>

      <input
        placeholder="Enter symptoms (e.g. fever, cough)"
        style={{ padding: "10px", width: "300px", marginTop: "10px" }}
      />

      <br /><br />

      <button style={{ padding: "10px 20px" }}>
        Check Symptoms
      </button>
    </div>
  );
}

export default App;