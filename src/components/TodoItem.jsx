import React from "react";

export default function TodoItem({ task, deleteTask }) {
  return (
    <li className="todo-item">
      {task} <button onClick={deleteTask}>Delete</button>
    </li>
  );
}
