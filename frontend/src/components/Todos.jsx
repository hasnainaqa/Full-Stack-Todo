import { useEffect, useState } from "react";
import { PlusCircle, Trash2, Edit } from "lucide-react";
import API from "../api";
import AddTodo from "./AddTodo";
import EditTodo from "./EditTodo";
import ViewTodo from "./ViewTodo";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [selectedTodo, setSelectedTodo] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const { data } = await API.get("/todos");
      setTodos(data);
    } catch (err) {
      alert("Error fetching todos");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      fetchTodos();
    } catch (err) {
      alert("Error deleting todo");
    }
  };

  return (
    // <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-10">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl p-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            My Todos
          </h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-semibold px-5 py-3 rounded-xl shadow-lg transition-all"
            >
              <PlusCircle size={22} /> Add Task
            </button>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.reload();
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:from-red-500 hover:to-red-700 text-white font-semibold px-5 py-3 rounded-xl shadow-lg transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {todos.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No tasks yet. Add your first todo!
          </p>
        ) : (
          <ul className="space-y-6">
            {todos.map((t) => (
              <li
                key={t._id}
                onClick={() => setSelectedTodo(t)}
                className="cursor-pointer relative bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-2xl text-gray-900 tracking-tight">
                      {t.title}
                    </h3>
                    <p className="text-gray-600 mt-2 leading-relaxed">
                      {t.description}
                    </p>
                    <span
                      className={`inline-block mt-3 px-4 py-1.5 text-sm font-medium rounded-full shadow-sm ${
                        t.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => setEditingTodo(t)}
                      className="p-2 rounded-full bg-yellow-100 hover:bg-yellow-200 text-yellow-800 shadow transition"
                    >
                      <Edit size={20} />
                    </button>
                    <button
                      onClick={() => deleteTodo(t._id)}
                      className="p-2 rounded-full bg-red-100 hover:bg-red-200 text-red-800 shadow transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {showAddModal && (
          <AddTodo
            mode="add"
            onClose={() => setShowAddModal(false)}
            onSubmit={async (newTodo) => {
              await API.post("/todos", newTodo);
              fetchTodos();
              setShowAddModal(false);
            }}
          />
        )}

        {editingTodo && (
          <EditTodo
            todo={editingTodo}
            onClose={() => setEditingTodo(null)}
            onSubmit={async (updatedTodo) => {
              await API.put(`/todos/${editingTodo._id}`, updatedTodo);
              fetchTodos();
              setEditingTodo(null);
            }}
          />
        )}

        {selectedTodo && (
          <ViewTodo todo={selectedTodo} onClose={() => setSelectedTodo(null)} />
        )}
      </div>
    </div>
  );
}
