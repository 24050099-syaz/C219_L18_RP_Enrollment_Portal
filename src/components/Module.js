import { useParams } from "react-router-dom";
import { getModule } from "../api";

export default function Module() {
  const { diplomaId, moduleId } = useParams(); 
  const moduleData = getModule({ diplomaId, moduleId });

  if (!moduleData) return <h2 className="not-found">Module not found</h2>;

  const { name, desc, lecturer } = moduleData;

  return (
    <div className="module-details">
      <h3>Module</h3>
      <h4>{name}</h4>
      <p>{desc}</p>

    
      {lecturer && (
        <>
          <h4 className="lecturer-name">{lecturer.name}</h4>
          <span>{lecturer.role}</span>
        </>
      )}
    </div>
  );
}