import { useState, useRef } from "react";

const AddingProjectModal = ({ ref, handleAddProject }) => {
  const [error, setError] = useState(null);
  const modal = ref;
  const titleRef = useRef();
  const dateRef = useRef();
  const descriptionRef = useRef();
  const summaryRef = useRef();

  function formatDate(dateString) {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "long" });
    const year = date.getFullYear();

    const ordinal = (day) => {
      if (day > 3 && day < 21) return "th";
      switch (day % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };

    return `${day}${ordinal(day)} of ${month}, ${year}`;
  }
  const handleBackdropClick = (e) => {
    if (e.target === modal.current) {
      ref.current.close();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      titleRef.current.value &&
      formatDate(dateRef.current.value) &&
      descriptionRef.current.value &&
      summaryRef.current.value
    ) {
      handleAddProject({
        title: titleRef.current.value,
        id: titleRef.current.value.slice(0, 4),
        date: formatDate(dateRef.current.value),
        description: descriptionRef.current.value,
        description2: summaryRef.current.value,
        tasks: [],
      });
      ref.current.close();
    } else if (!titleRef.current.value) {
      setError("title");
    }
  };

  return (
    <dialog
      onClick={handleBackdropClick}
      ref={modal}
      className="overflow-auto p-10 h-4/5 bg-zinc-200 w-3/4 mt-36 backdrop:bg-black/70"
    >
      <h2 className="text-center font-semibold text-4xl">
        Project information
      </h2>
      <form
        onSubmit={handleSubmit}
        className="font-semibold text-xl px-32 h-full flex flex-col justify-around"
      >
        <fieldset className="flex justify-between">
          <label htmlFor="newProjectTitle">Title</label>
          <input
            id="newProjectTitle"
            ref={titleRef}
            className="w-2/5 h-8 border border-black"
            type="text"
          />
        </fieldset>

        <fieldset className="flex justify-between">
          <label htmlFor="newProjectDate">Date</label>
          <input
            id="newProjectDate"
            ref={dateRef}
            className="w-2/5 h-8 border border-black"
            type="date"
          />
        </fieldset>

        <fieldset className="flex justify-between items-center">
          <label htmlFor="newProjectDescription">Description</label>
          <input
            id="newProjectDescription"
            ref={descriptionRef}
            className="w-2/5 h-24 border border-black"
            type="text"
          />
        </fieldset>

        <fieldset className="flex justify-between">
          <label htmlFor="newProjectSecondDescription">
            Summarize the steps in one sentence
          </label>
          <input
            id="newProjectSecondDescription"
            ref={summaryRef}
            className="w-2/5 h-8 border border-black"
            type="text"
          />
        </fieldset>

        <button
          type="submit"
          className="w-32 h-12 self-center bg-zinc-800 rounded-xl text-gray-300 hover:text-gray-100"
        >
          Create
        </button>
      </form>

      {error && <p>Please enter a Valid {error}</p>}
    </dialog>
  );
};

export default AddingProjectModal;
