import { useState } from "react";
import { useProjects } from "../context/ProjectContext";
import ProjectForm from "../components/ProjectForm";
import { Button, Grid, Typography, Box } from "@mui/material";
import ProjectCard from "../components/ProjectCard";

const Dashboard = () => {
  const { projects } = useProjects();
  const [showForm, setShowForm] = useState(false);

  return (
    <Box>
      <div className="header">
           <h1 className="heading1">Dashboard</h1>

            <div className="header2">
                <h1 className="PMU">Project Manager UI</h1>
                <p className="Welcome">
                  Welcome to the Project Manager application!
                </p>
            </div>
        </div>

    <Box sx={{ padding: 4 }}>
       <Button
            variant="contained"
            onClick={() => setShowForm(true)}
            sx={{ mb: 2 }}
        >
            + Create Project
       </Button>



      {showForm && <ProjectForm onClose={() => setShowForm(false)} />}

      {projects.length === 0 && (
        <Typography sx={{ mt: 2 }}>
          No projects yet
        </Typography>
      )}

     
             <Grid container spacing={2} sx={{ mt: 1 }}>
                    {projects.map((project) => (
                    <Grid item xs={12} md={6} lg={4} key={project.id}>
                        <ProjectCard project={project} />
                    </Grid>
                    ))}
             </Grid>
        </Box>

    </Box>
  );
};

export default Dashboard;
