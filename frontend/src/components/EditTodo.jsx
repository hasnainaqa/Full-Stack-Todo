import React, { useState } from "react";

function EditTodo({ todo, onClose, onSubmit }) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);
  const [status, setStatus] = useState(todo.status === "completed");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      description,
      status: status ? "completed" : "pending",
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg transform transition-all scale-100">
        {/* Header */}
        <h3 className="text-2xl font-extrabold text-gray-800 mb-6 text-center">
          ✏️ Edit Task
        </h3>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 px-4 py-3 rounded-xl shadow-sm outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Description
            </label>
            <textarea
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 px-4 py-3 rounded-xl shadow-sm outline-none min-h-[100px]"
            />
          </div>

          {/* Status */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="status"
              checked={status}
              onChange={(e) => setStatus(e.target.checked)}
              className="w-5 h-5 accent-green-600 cursor-pointer"
            />
            <label htmlFor="status" className="text-gray-700 font-medium">
              Mark as Completed
            </label>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium shadow-sm transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-[#52ff34] hover:bg-[#52ff34] transition-all text-black font-semibold shadow-md transition"
            >
              Update Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTodo;
