import { useState } from "react";
import Input from "./Input.jsx";

// The login form: two boxes and a Login button.
function Login(props) {
  // what's typed in the Username box
  const [username, setUsername] = useState("");
  // an error message, or "" when there's no error
  const [error, setError] = useState("");

  // Runs on every keystroke and saves what's in the Username box.
  function handleChange(event) {
    setUsername(event.target.value);
  }

  // Runs when Login is clicked. Shows an error if the name is empty,
  // otherwise sends the name up to App.
  function handleClick() {
    if (username === "") {
      console.log("No username typed");
      setError("Please type a username.");
      return;
    }
    console.log("Logging in as", username);
    setError("");
    props.onLogin(username);
  }

  return (
    <form className="form">
      <Input
        type="text"
        placeholder="Username"
        value={username}
        onChange={handleChange}
      />
      <Input type="password" placeholder="Password" />
      <button type="button" onClick={handleClick}>Login</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default Login;
