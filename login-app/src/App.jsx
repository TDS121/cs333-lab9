import "./App.css";
import Login from "./Login.jsx";
import { useState } from "react";
import Counter from "./Counter.jsx";

const hour = new Date().getHours();
console.log("The hour is", hour);


// The whole page. Shows the hello screen or the login form.
function App() {
  // isLoggedIn starts out false. setIsLoggedIn changes it and redraws the page.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  console.log("App drew the page, isLoggedIn is", isLoggedIn);

  // Saves the name and logs the user in.
  function handleLogin(name) {
    console.log("Login clicked");
    setUsername(name);
    setIsLoggedIn(true);
  }

  // Logs the user out, so the form shows again.
  function handleLogout() {
    console.log("Log out clicked");
    setIsLoggedIn(false);
  }

  return (
    <div className="App">
      {isLoggedIn ? (
        <div>
          <h1>Hello, {username}!</h1>
          <button onClick={handleLogout}>Log out</button>
          <Counter />
          <Counter />
        </div>
      ) : (
        <Login onLogin={handleLogin} />
      )}
      {hour >= 17 && <p>It's after 5. Take a break!</p>}
    </div>
  );
}




export default App;
