import Dashboard from "./pages/Dashboard";
import ProjectDetails from "./pages/ProjectDetails";
import Reminders from "./pages/Reminders";
import Sidebar from "./components/Sidebar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
 

  return (
    <>
       <BrowserRouter>

       <Sidebar />  
          
           <main className="main-content">
             

              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/project/:id" element={<ProjectDetails />} />
                <Route path="/reminders" element={<Reminders />} />
              </Routes>

          </main>
    </BrowserRouter>

    </>
  )
}

export default App
