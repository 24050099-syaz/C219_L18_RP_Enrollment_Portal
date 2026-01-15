import { useParams, NavLink } from "react-router-dom";
import { getDiploma } from "../api";

export default function Diploma() {
  const { diplomaId } = useParams();
  const diploma = getDiploma(diplomaId);

  if (!diploma) return <h2 className="not-found">Diploma not found</h2>;

  return (
    <>
      <h2>{diploma.name} Diploma</h2>
      <ul className="session-list">
        {diploma.modules.map((mod) => (
          <li className="session" key={mod.id}>
            <NavLink 
              to={mod.id}
              className={({ isActive }) => (isActive ? "session-active" : null)}
            >
              <p className="session-name">{mod.id.toUpperCase()} | {mod.name}</p>
            </NavLink>
          </li>
        ))}
      </ul>
    </>
  );
}