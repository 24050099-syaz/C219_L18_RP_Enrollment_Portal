import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Register your interest</h1>
      <p>Please register the course you are interested in!</p>
      
      <form onSubmit={(e) => { e.preventDefault(); navigate("/confirmed"); }}>
        <label>
          Name:
          <input type="text" placeholder="Enter your name" required />
        </label>
        <label>
          Email:
          <input type="email" placeholder="Enter your email" required />
        </label>
        <label>
          Course:
          <input type="text" placeholder="e.g. Financial Technology" required />
        </label>
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}