"use client";

import { useState, useEffect } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

export default function TodoPage() {
  const { data: session, status } = useSession();
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch todos when logged in
  useEffect(() => {
    if (!session) return; // only fetch if logged in

    const fetchTodos = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/todos");
        const data = await res.json();
        setTodos(data);
      } catch (error) {
        console.error("Failed to fetch todos:", error);
      }
      setLoading(false);
    };
    fetchTodos();
  }, [session]);

  // Add a new todo
  const addTodo = async () => {
    if (input.trim() === "") return;

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "add", text: input }),
      });

      const newTodo = await res.json();
      if (!newTodo.error) {
        setTodos([...todos, newTodo]);
        setInput("");
      }
    } catch (error) {
      console.error("Failed to add todo:", error);
    }
  };

  // Toggle a todo
  const toggleTodo = async (id) => {
    try {
      const res = await fetch("/api/todos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle", id }),
      });

      const updatedTodo = await res.json();
      if (!updatedTodo.error) {
        setTodos(todos.map((t) => (t._id === id ? updatedTodo : t)));
      }
    } catch (error) {
      console.error("Failed to toggle todo:", error);
    }
  };

  // Remove a todo
  const removeTodo = async (id) => {
    try {
      const res = await fetch("/api/todos", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id }),
      });

      const result = await res.json();
      if (!result.error) {
        setTodos(todos.filter((t) => t._id !== id));
      }
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  // ---- UI Rendering ----
  if (status === "loading") return <p>Loading session...</p>;

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-screen font-sans">
        <h1 className="text-3xl font-bold mb-4">Todo App</h1>
        <p className="mb-4">You must log in to manage your todos.</p>
        <button
          onClick={() => signIn("google")}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
        >
          Login with Google
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-8 p-6 rounded-2xl shadow-lg bg-white font-sans">
      {/* User Info Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <img
            src={session.user.image}
            alt="profile"
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <h2 className="font-semibold">{session.user.name}</h2>
            <p className="text-sm text-gray-600">{session.user.email}</p>
          </div>
        </div>
        <button
          onClick={() => signOut()}
          className="text-sm bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-4">My Todos</h1>

      {/* Input Field */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={addTodo}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      {loading ? (
        <p>Loading...</p>
      ) : todos.length > 0 ? (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className={`flex justify-between items-center p-3 rounded-lg shadow-sm ${
                todo.completed ? "bg-gray-200 line-through text-gray-500" : "bg-gray-100"
              }`}
            >
              <span
                onClick={() => toggleTodo(todo._id)}
                className="cursor-pointer flex-1"
              >
                {todo.text}
              </span>
              <button
                onClick={() => removeTodo(todo._id)}
                className="ml-3 text-red-500 hover:text-red-700"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No todos yet. Add one above 👆</p>
      )}
    </div>
  );
}
