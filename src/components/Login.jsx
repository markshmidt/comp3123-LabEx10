import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginSuccess, logout } from "../features/auth/auth-slice";

export default function Login() {
  const dispatch = useDispatch();
  const { loggedIn } = useSelector(state => state.auth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const fakeApiLogin = () => {
    return "FAKE.JWT.TOKEN.123456";
  };

  const handleLogin = () => {
    const token = fakeApiLogin();
    dispatch(loginSuccess(token));
  };

  return (
    <div>
      <h2>Login</h2>

      {loggedIn ? (
        <>
          <p>You are logged in ✔</p>
          <button onClick={() => dispatch(logout())}>
            Logout
          </button>
        </>
      ) : (
        <>
          <input
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          /><br/><br/>

          <input
            placeholder="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          /><br/><br/>

          <button onClick={handleLogin}>
            Login
          </button>
        </>
      )}
    </div>
  );
}
