import React from "react";

function ViewTodo({ todo, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-[500px] max-w-full p-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
        <div className="flex justify-between ">
          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {todo.title}
          </h2>
          {/* Status */}
          <span
            className={`inline-block mb-4 px-4 py-1.5 text-sm font-medium rounded-full shadow-sm ${
              todo.status === "completed"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {todo.status}
          </span>
        </div>
        {/* Description */}
        <p className="text-gray-600 mb-4">{todo.description}</p>

        {/* Date */}
        <p className="text-sm text-gray-500">
          Created on:{" "}
          {todo.date
            ? new Date(todo.date).toLocaleString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })
            : "Unknown"}
        </p>
      </div>
    </div>
  );
}

export default ViewTodo;
