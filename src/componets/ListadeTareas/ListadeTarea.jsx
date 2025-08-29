import React, { useState } from "react";
import "./ListaDeTareas.css"; // Importa los estilos

function ListaDeTareas() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { text: newTask, done: false }]);
    setNewTask("");
  };

  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].done = !updatedTasks[index].done;
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.done;
    if (filter === "pending") return !task.done;
    return true;
  });

  return (
    <div className={`task-app ${darkMode ? "dark" : ""}`}>
      {/* Header con título y botón de modo oscuro */}
      <header className="task-header">
        <h1>📌 Lista de tareas</h1>
        <button className="dark-mode-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Modo Claro" : "🌙 Modo Oscuro"}
        </button>
      </header>

      {/* Input para nueva tarea */}
      <div className="task-input">
        <input
          type="text"
          placeholder="Escribe una nueva tarea..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>➕ Agregar</button>
      </div>

      {/* Filtros */}
      <div className="task-filters">
        <button onClick={() => setFilter("all")}>📋 Todos</button>
        <button onClick={() => setFilter("pending")}>⏳ Pendientes</button>
        <button onClick={() => setFilter("done")}>✅ Completadas</button>
      </div>

      {/* Tabla de tareas */}
      <table className="task-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Tarea</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredTasks.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                ✨ No hay tareas en esta vista
              </td>
            </tr>
          ) : (
            filteredTasks.map((task, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td className={task.done ? "done" : ""}>{task.text}</td>
                <td>{task.done ? "✅ Completada" : "⏳ Pendiente"}</td>
                <td>
                  <button onClick={() => toggleTask(index)}>
                    {task.done ? "↩️ Desmarcar" : "✔️ Marcar"}
                  </button>
                  <button onClick={() => deleteTask(index)}>🗑️ Eliminar</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaDeTareas;
