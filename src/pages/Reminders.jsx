import ReminderCard from "../components/ReminderCard";
import { useProjects } from "../context/ProjectContext";

const Reminders = () => {
  const { projects } = useProjects();

  const reminders = projects.flatMap(
    (p) => p.reminders?.map((r) => ({ ...r, projectName: p.name })) || []
  );

  return (
    <div>

        <div className="header">
           <h1 className="heading1">Reminders</h1>

            <div className="header2">
                <h1 className="PMU">Project Manager UI</h1>
                <p className="Welcome">
                  Welcome to the Project Manager application!
                </p>
            </div>
        </div>

      {reminders.length === 0 && <p>No reminders found</p>}

      {reminders.map((reminder, index) => (
         <ReminderCard key={index} reminder={reminder} index={index} />
      ))}
    </div>
  );
};

export default Reminders;
