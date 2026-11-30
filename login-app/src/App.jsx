import "./App.css";
import Login from "./Login.jsx";
import { useState } from "react";

const hour = new Date().getHours();
console.log("The hour is", hour);


function App() {
  // isLoggedIn starts out false. setIsLoggedIn changes it and redraws the page.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  console.log("App drew the page, isLoggedIn is", isLoggedIn);

  function handleLogin() {
    console.log("Login clicked");
    setIsLoggedIn(true);
  }

  function handleLogout() {
    console.log("Log out clicked");
    setIsLoggedIn(false);
  }

  return (
    <div className="App">
      {isLoggedIn ? (
        <div>
          <h1>Hello</h1>
          <button onClick={handleLogout}>Log out</button>
        </div>
      ) : (
        <Login onLogin={handleLogin} />
      )}
      {hour >= 17 && <p>It's after 5. Take a break!</p>}
    </div>
  );
}




export default App;
