import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useProjects } from "../context/ProjectContext";

const ProjectDetails = () => {
  const { id } = useParams();
  const { projects, addTask, updateProject } = useProjects();

  const project = projects.find((p) => String(p.id) === id);

  const [taskName, setTaskName] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [status, setStatus] = useState("Todo");

  const tasks = project?.tasks || [];

 
  useEffect(() => {
    if (!project) return;

    const total = tasks.length;
    const done = tasks.filter((t) => t.status === "Done").length;
    const completion = total ? Math.round((done / total) * 100) : 0;

    updateProject(project.id, { completion });
  }, [tasks, project, updateProject]);

  if (!project) return <p>Project not found</p>;

  const handleAddTask = () => {
    if (!taskName) return alert("Task name required");

    addTask(project.id, {
      id: Date.now().toString(),
      name: taskName,
      description: taskDesc,
      assignedTo,
      status,
    });

    setTaskName("");
    setTaskDesc("");
    setAssignedTo("");
    setStatus("Todo");
  };

  return (
    <div>
      {/* Header */}
      <div className="header">
        
        <div>
        <h1 className="heading1">Project Details</h1>
      <button className="go-back-btn" onClick={() => window.history.back()}>← Go Back</button>
        </div>
        

        <div className="header2">
          <h1 className="PMU">Project Manager UI</h1>
          <p className="Welcome">
            Welcome to the Project Manager application!
          </p>
        </div>
      </div>

     
     
<div className="project-summary">
  <div className="summary-header">
    <h1 className="project-name">{project.name}</h1>
    <span className={`badge status ${project.status?.toLowerCase().replace(" ", "-")}`}>
      {project.status}
    </span>
  </div>

  <p className="project-description">{project.description}</p>

  <div className="summary-grid">
    <div className="summary-item">
      <span className="label">Priority</span>
      <span className={`badge priority ${project.priority?.toLowerCase()}`}>
        {project.priority}
      </span>
    </div>

    <div className="summary-item">
      <span className="label">Dates</span>
      <span className="value">
        {project.startDate} → {project.endDate}
      </span>
    </div>

    <div className="summary-item">
      <span className="label">Assignees</span>
      <span className="value">
        {project.assignees?.join(", ") || "None"}
      </span>
    </div>

    <div className="summary-item">
      <span className="label">Completion</span>
      <span className="value">
        {project.completion || 0}%
      </span>
    </div>
  </div>
</div>



   
      <div className="projectDetails">
        <h2>Tasks ({tasks.length})</h2>

        {/* Task List */}
        {tasks.length === 0 && <p>No tasks added</p>}

        {tasks.map((task) => (
          <div key={task.id} className="taskItem">
            <h4>{task.name}</h4>
            <p>{task.description}</p>
            <p>Assigned to: {task.assignedTo || "Unassigned"}</p>
            <p>Status: {task.status}</p>
          </div>
        ))}

        {/* Add Task */}
        <h3>Add Task</h3>

        <input
          placeholder="Task name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <textarea
          placeholder="Task description"
          value={taskDesc}
          onChange={(e) => setTaskDesc(e.target.value)}
        />

        <input
          placeholder="Assigned to"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Todo</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <button onClick={handleAddTask}>Add Task</button>
      </div>

 
      <div className="projectDetails">
        <h2 className="">Reminders  ({tasks.length})</h2>
         
         <div className="reminder-section">
            <div>
                 <h5 className="project-Reminder-label">Reminder description</h5>
                <p className="project-Reminder-details">{project.description}</p>
            </div>
             <div>
                <h5 className="project-Reminder-label" style={{color:'red'}}>Last Date </h5>
                <p className="project-Reminder-details" style={{backgroundColor:'#dc2626'}}>    {new Date(project.endDate).toLocaleDateString("en-GB", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                    })}</p>
             </div>

              <div>
                <h5 className="project-Reminder-label" > Started Date</h5>
                <p className="project-Reminder-details">  {project.startDate}</p>
             </div>
         </div>
       
      </div>
    </div>
  );
};

export default ProjectDetails;
