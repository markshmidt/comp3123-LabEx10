import { useSelector } from "react-redux";

export default function ProtectedPage() {
  const { loggedIn } = useSelector(state => state.auth);

  if (!loggedIn) {
    return <h3 style={{color:'red'}}>Access denied — please login first.</h3>;
  }

  return (
    <div>
      <h2>Protected Page</h2>
      <p>This page is visible only when logged in.</p>
    </div>
  );
}
