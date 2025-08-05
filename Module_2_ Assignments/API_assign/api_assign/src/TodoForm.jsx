// src/components/TodoForm.jsx
import React, { useState } from "react";

const TodoForm = () => {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          completed: false,
          userId: 1,
        }),
      });

      if (!response.ok) throw new Error("Failed to create todo");

      const data = await response.json();
      setTodos((prev) => [data, ...prev]);
      setTitle("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Add Todo</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          placeholder="Enter todo"
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <button type="submit">Add</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title} – {todo.completed ? "Done" : "Pending"}</li>
        ))}
      </ul>
    </div>
  );
};

export default TodoForm;
