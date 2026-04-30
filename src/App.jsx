import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";

function App() {
  const [projects, setProjects] = useState([
    {
      title: "HTML",
      id: "HTML",
      date: "30th of April, 2025",
      description: "HyperText Markup Language",
      description2: "It forms the structure of any web page",
      tasks: ["What does the head consists of?", "Introduction to the body"],
    },
    {
      title: "CSS",
      id: "CSS",
      date: "9th of April, 2025",
      description: "Cascading style sheets",
      description2: "It's used to style the elements in the web page",
      tasks: [
        "Learning Selectors",
        "Learning styles",
        "Pseudo classes",
        "Pseudo classes",
      ],
    },
    {
      title: "JavaScript",
      id: "JS",
      date: "19th of Mar, 2025",
      description: "JavaScript the language of the web",
      description2: "It brings the application to life by adding functionality",
      tasks: ["Variables", "Operators", "Dom Manipulation"],
    },
    {
      title: "ReactJS",
      id: "React",
      date: "26th of Feb, 2025",
      description: "React is a JavaScript Library",
      description2:
        "It is used to create single page applications using the JavaScript language",
      tasks: ["Components", "Hooks"],
    },
  ]);

  const [selectedProject, setSelectedProject] = useState(null);

  const handleView = (project) => {
    setSelectedProject(project);
  };

  const handleAddProject = (addedProject) => {
    setProjects((prevProjects) => [...prevProjects, addedProject]);
  };

  const handleDeleteProject = (project) => {
    setSelectedProject(null);
    setProjects((prevProjects) =>
      prevProjects.filter((p) => p.id != project.id),
    );
  };

  const handleAddTask = (task, currentProject) => {
    setProjects((prevProjects) =>
      prevProjects.map((project) => {
        if (project.id === currentProject.id) {
          const updated = { ...project, tasks: [...project.tasks, task] };
          setSelectedProject(updated);
          return updated;
        }
        return project;
      }),
    );
  };

  const handleDeleteTask = (index, currentProject) => {
    setProjects((prevProjects) =>
      prevProjects.map((project) => {
        if (project.id === currentProject.id) {
          const updated = {
            ...project,
            tasks: project.tasks.filter((_, i) => i !== index),
          };
          setSelectedProject(updated);
          return updated;
        }
        return project;
      }),
    );
  };

  return (
    <div className="flex h-screen w-screen">
      <Sidebar
        projects={projects}
        handleView={handleView}
        handleAddProject={handleAddProject}
      />
      <Main
        selectedProject={selectedProject}
        handleDeleteProject={handleDeleteProject}
        handleAddTask={handleAddTask}
        handleDeleteTask={handleDeleteTask}
      />
    </div>
  );
}

export default App;
