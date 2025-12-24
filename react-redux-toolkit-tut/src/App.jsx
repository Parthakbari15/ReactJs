import React from "react";
import { useState } from "react";
import { Trash } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeTodo } from "./redux/Slice/todoSlice";

const App = () => {
  const notes = useSelector((state) => state.todos);
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();
  const submitFormHandler = (e) => {
    e.preventDefault();
    dispatch(addTodo({ text: description, heading: heading }));
    setHeading("");
    setDescription("");
    console.log("Form submitted", { heading, description });
  };

  const deleteNotes = (index) => {
    dispatch(removeTodo(index));
  };

  return (
    <div className="bg-black text-white lg:flex lg:h-screen sm:h-full">
      <form
        onSubmit={(e) => {
          submitFormHandler(e);
        }}
        className="flex flex-col gap-4 w-full lg:w-1/2 p-10 "
      >
        <h1 className="text-4xl">Add Notes</h1>
        <input
          className="px-4  py-4 w-full border-2 bg-amber-50 text-black text-2xl outline-none rounded-2xl"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          type="text"
          placeholder="Notes Heading"
        />
        <textarea
          className="px-4  py-4  w-full border-2 bg-amber-50 text-black text-2xl outline-none rounded-2xl h-28"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          type="text"
          placeholder="Notes details"
        />
        <button className="bg-pink-700 h-14 w-full rounded-2xl text-3xl active:scale-90">
          Add
        </button>
      </form>
      <div className="flex p-10 flex-col lg:w-1/2  ">
        <h1 className="text-4xl">Your Notes</h1>
        <div className=" flex  flex-wrap  gap-3 overflow-auto pt-4 items-start justify-start">
          {notes.map((note, index) => (
            <div
              key={note.id}
              className="relative bg-cover rounded-xs text-black  p-6  h-60 w-50 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]"
            >
              <h2 className="text-2xl font-bold mb-2 uppercase ">
                {note.heading}
              </h2>
              <p className="text-shadow-2xs leading-tight text-gray-500 ">
                {note.description}
              </p>
              <button
                onClick={() => {
                  deleteNotes(note.id);
                }}
                className="absolute bottom-4 right-4 text-red-600 hover:text-red-800"
              >
                <Trash />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
