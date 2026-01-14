import { createContext, useContext, useEffect, useState } from "react";
import { loadProjects, saveProjects } from "../utils/storage";

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
    
    const [projects, setProjects] = useState(() => loadProjects());

    useEffect(() => {
        saveProjects(projects);
    }, [projects]);



  const addProject = (project) => {
    setProjects((prev) => [...prev, project]);
  };

   const updateProject = (id, updatedData) => {
        setProjects((prev) =>
        prev.map((p) =>
            p.id === id ? { ...p, ...updatedData } : p
        )
    );
  };

  
   const addTask = (projectId, task) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId? { ...p, tasks: [...(p.tasks || []), task] }: p
      )
    );
  };

  const addReminder = (projectId, reminder) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, reminders: [...(p.reminders || []), reminder] }: p
      )
    );
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        addTask,
        addReminder,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => useContext(ProjectContext);
