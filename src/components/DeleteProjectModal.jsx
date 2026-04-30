const DeleteProjectModal = ({ ref, handleDeleteProject, selectedProject }) => {
  const handleBackdropClick = (e) => {
    if (e.target === ref.current) {
      ref.current.close();
    }
  };

  return (
    <dialog
      onClick={handleBackdropClick}
      className="p-10 h-3/5 bg-zinc-200 w-2/4 mt-36 backdrop:bg-black/70"
      ref={ref}
    >
      <div className="flex flex-col h-full items-center justify-around">
        <p className="text-3xl bold">
          Are you sure you want to delete this project?
        </p>
        <p className="text-2xl text-rose-600">THIS ACTION CANNOT BE UNDONE</p>
        <div className="flex justify-around w-1/2">
          <button
            onClick={() => {
              handleDeleteProject(selectedProject);
              ref.current.close();
            }}
            className="w-32 h-12 self-center bg-zinc-800 rounded-xl text-gray-300 hover:text-rose-600"
          >
            Yes, Delete
          </button>
          <button
            onClick={() => {
              ref.current.close();
            }}
            className="w-32 h-12 self-center bg-zinc-800 rounded-xl text-gray-300 hover:text-gray-100"
          >
            No, Keep
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default DeleteProjectModal;
