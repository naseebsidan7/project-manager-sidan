import { useNavigate } from "react-router-dom";


const ProjectCard = ({ project = {} }) => {
  const navigate = useNavigate();

  const {
    id,
    name = "Untitled Project",
    status = "Planned",
    priority = "Medium",
    endDate,
    assignees = [],
    tasks = [],
  } = project;

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "Done").length;
  const completion = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <div
      className="project-card"
      onClick={() => navigate(`/project/${id}`)}
    >
      {/* Project Name */}
      <h3 className="project-title">{name}</h3>

      {/* Completion */}
      <div className="project-progress">
        <span>Completion: {completion}%</span>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      {/* Meta */}
      <p className="project-meta">Total Tasks: {totalTasks}</p>

      {endDate && (
        <p className="project-meta">Due Date: {new Date(endDate).toLocaleDateString("en-GB", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        year: "numeric",})}
        </p>
      )}

      {/* Assignees */}
      {assignees.length > 0 && (
        <div className="assignees">
          {assignees.slice(0, 3).map((a, index) => (
            <div key={index} className="avatar">
              {a?.toUpperCase()}
            </div>
          ))}
          {assignees.length > 3 && (
            <div className="avatar more">
              +{assignees.length - 3}
            </div>
          )}
        </div>
      )}

      {/* Status & Priority */}
      <div className="project-tags">
        <span className={`tag status ${status.toLowerCase().replace(" ", "-")}`}>
          {status}
        </span>
        <span className={`tag priority ${priority.toLowerCase()}`}>
          {priority}
        </span>
      </div>
    </div>
  );
};

export default ProjectCard;
