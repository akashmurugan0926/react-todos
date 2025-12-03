import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) setTodos(savedTodos);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!todo.trim()) return;
    if (editingIndex !== null) {
      // update mode
      const updated = [...todos];
      updated[editingIndex].text = todo;
      setTodos(updated);
      setEditingIndex(null);
    } else {
      setTodos([...todos, { text: todo, completed: false }]);
    }
    setTodo("");
  };

  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
    // if deleting the one being edited, cancel edit
    if (editingIndex === index) {
      setEditingIndex(null);
      setTodo("");
    }
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setTodo(todos[index].text);
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setTodo("");
  };

  return (
    <div className="page-bg">
      <div className="card">
        <h2 className="card-title">📝 My To-Do List</h2>

        <div className="input-row">
          <input
            className="task-input"
            placeholder="Enter a new task..."
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
          />
          <div className="right-buttons">
            {editingIndex !== null ? (
              <>
                <button className="btn primary" onClick={addTodo}>
                  Update
                </button>
                <button className="btn ghost" onClick={cancelEdit}>
                  Cancel
                </button>
              </>
            ) : (
              <button className="btn primary" onClick={addTodo}>
                Add
              </button>
            )}
          </div>
        </div>

        <ul className="todo-list">
          {todos.map((item, index) => (
            <li className="todo-item" key={index}>
              <div
                className={`todo-text ${item.completed ? "completed" : ""}`}
                onClick={() => toggleComplete(index)}
                title="Click to toggle complete"
              >
                {item.text}
              </div>

              <div className="item-actions">
                <button className="btn small" onClick={() => startEdit(index)}>
                  Edit
                </button>
                <button
                  className="btn small danger"
                  onClick={() => deleteTodo(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
