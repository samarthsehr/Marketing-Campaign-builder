import { useState } from "react";
import Home from "./components/Home";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [page, setPage] = useState(() =>
    localStorage.getItem("token") ? "dashboard" : "home",
  );

  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <div>
      {page === "home" && <Home setPage={setPage} />}
      {page === "signup" && <Signup setPage={setPage} />}
      {page === "login" && <Login setPage={setPage} />}
      {page === "dashboard" &&
        (isLoggedIn ? <Dashboard setPage={setPage} /> : <Home setPage={setPage} />)}
    </div>
  );
}

export default App;
