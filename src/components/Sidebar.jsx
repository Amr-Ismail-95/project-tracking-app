import { useState, useRef } from "react";
import AddingProjectModal from "./AddingProjectModal";

const Sidebar = ({ projects, handleView, handleAddProject }) => {
  const [isActive, setIsActive] = useState(null);

  const handleClick = (project) => {
    setIsActive(project);
  };
  const modal = useRef();
  const handleOpen = () => modal.current.showModal();
  return (
    <>
      <AddingProjectModal ref={modal} handleAddProject={handleAddProject} />
      <aside className="rounded-tr-2xl bg-[#131313] text-gray-100 pt-28 pl-8 h-full w-1/5">
        <h2 className="font-semibold text-2xl">YOUR PROJECTS</h2>
        <button
          onClick={handleOpen}
          className="bg-zinc-800 mt-10 w-32 h-9 rounded-xl text-gray-300 hover:text-gray-100"
        >
          + Add Project
        </button>
        <ul className="mt-20">
          {projects.map((project) => {
            return (
              <li
                key={project.id}
                onClick={() => {
                  handleView(project);
                  handleClick(project.id);
                }}
                className={`mb-3 cursor-pointer w-5/6 py-1 px-2 hover:bg-[#1d1918] ${isActive == project.id ? "bg-[#1d1918]" : ""}`}
              >
                {project.title}
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
