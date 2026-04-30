import { useRef } from "react";
import DeleteProjectModal from "./DeleteProjectModal";
const Main = ({
  selectedProject,
  handleDeleteProject,
  handleAddTask,
  handleDeleteTask,
}) => {
  const task = useRef();
  const deleteModal = useRef();
  const handleOpenModal = () => deleteModal.current.showModal();
  return (
    <>
      <DeleteProjectModal
        ref={deleteModal}
        handleDeleteProject={handleDeleteProject}
        selectedProject={selectedProject}
      />
      <main
        className={`pt-24 px-16 h-screen w-4/5 ${!selectedProject ? "flex justify-center text-bold text-2xl" : ""}`}
      >
        {!selectedProject && <p>Select a project to view details</p>}
        {selectedProject && (
          <>
            <div className="w-100 mb-2 flex justify-between">
              <h2 className="font-bold text-4xl">{selectedProject.title}</h2>
              <button
                onClick={handleOpenModal}
                className="font-medium text-lg bg-zinc-800 mt-10 w-32 h-9 rounded-xl text-gray-300 hover:text-rose-600"
              >
                Delete
              </button>
            </div>

            <p className="mb-3 text-gray-700">{selectedProject.date}</p>
            <p className="mb-3 text-xl font-semibold">
              {selectedProject.description}
            </p>
            <p className="text-xl pb-3 mb-3 font-semibold border-2 border-transparent border-b-zinc-300">
              {selectedProject.description2}
            </p>
            <h2 className="font-bold text-3xl mb-2">TASKS</h2>
            <input
              ref={task}
              className="bg-[#e3e3e3] w-1/5 h-8 mr-4"
              type="text"
            />
            <button
              onClick={() => {
                task.current.value.trim()
                  ? handleAddTask(task.current.value, selectedProject)
                  : task.current.value;
                task.current.value = "";
              }}
              className="font-semibold text-lg bg-zinc-800 mt-10 w-32 h-9 rounded-xl text-gray-300 hover:text-gray-100"
            >
              AddTask
            </button>
            <ul className="bg-[#e3e3e3] mt-10 w-4/5 p-8">
              {selectedProject.tasks.map((task, index) => {
                return (
                  <div
                    className={`${selectedProject.tasks.indexOf(task) != selectedProject.tasks.length - 1 ? "mb-8" : null} flex justify-between`}
                  >
                    <li key={index} className="text-xl w-auto font-medium">
                      {task}
                    </li>
                    <button
                      onClick={() => handleDeleteTask(index, selectedProject)}
                      id={selectedProject.id}
                      className="font-medium text-lg bg-zinc-800  w-32 h-9 rounded-xl text-gray-300 hover:text-rose-600"
                    >
                      Clear
                    </button>
                  </div>
                );
              })}
            </ul>
          </>
        )}
      </main>
    </>
  );
};

export default Main;
