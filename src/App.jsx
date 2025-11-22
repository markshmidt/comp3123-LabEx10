import Login from "./components/Login.jsx";
import ProtectedPage from "./components/ProtectedPage.jsx";

export default function App() {
  return (
    <div style={{padding: 40}}>
      <h1>React Redux JWT Demo</h1>

      <Login />

      <br/><hr/><br/>

      <ProtectedPage />
    </div>
  );
}
