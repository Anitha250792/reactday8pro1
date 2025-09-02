import React, { useState } from "react";
import TodoInput from "./components/TodoInput.jsx";
import TodoItem from "./components/TodoItem.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
    }
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1>To-Do List</h1>
      <TodoInput addTask={addTask} />
      <ul className="task-list">
        {tasks.map((task, index) => (
          <TodoItem key={index} task={task} deleteTask={() => deleteTask(index)} />
        ))}
      </ul>
    </div>
  );
}
