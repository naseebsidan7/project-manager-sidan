import { useState } from "react";
import { useProjects } from "../context/ProjectContext";

const ProjectForm = ({ onClose }) => {
    const { addProject } = useProjects()

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [status, setStatus] = useState("Planned");
    const [priority, setPriority] = useState("Medium");
    const [assignees, setAssignees] = useState("");

    //     {
    //   id: string,
    //   name: string,
    //   description: string,
    //   startDate: string,
    //   endDate: string,
    //   status: "Planned" | "In Progress" | "Completed",
    //   priority: "Low" | "Medium" | "High",
    //   manager: string,
    //   assignees: [],
    //   tasks: [],
    //   reminders: [ Reminder Date {string} , Description {string} ]
    // }


    const handleSubmit = (e) => {
            e.preventDefault();

            if (!name) {
              alert("Project name is required");
              return;
            }

            if (new Date(endDate) < new Date(startDate)) {
              alert("End date must be after start date");
                return;
            }

            if (!assignees) {
                alert("At least one assignee required");
                return;
            }

            const newProject = {
            id: Date.now().toString(),
            name,
            description,
            startDate,
            endDate,
            status,
            priority,
            manager: "You",
            assignees: assignees.split(","),
            tasks: [],
            reminders: []
            };

            addProject(newProject);
            onClose();
  };


  return (
    <div className="projectForm" style={{ border: "1px solid #ccc", padding: 20 }}>
      <h2 className="Forum" style={{fontSize:'30px'}} >Create Project</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Planned</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          placeholder="Assignees (comma separated)"
          value={assignees}
          onChange={(e) => setAssignees(e.target.value)}
        />

        <div className="button-group">
            <button type="submit" style={{backgroundColor:'#2e7d32'}}>Create</button>
            <button type="button" style={{backgroundColor:'#d32f2f'}} onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm