import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, removeTodo } from "./todoSlice";

function App() {
  const [task, setTask] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (task.trim()) {
      dispatch(addTodo(task));
      setTask("");
    }
  };

  return (
    <div className="container py-5" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      <div className="row justify-content-center">
        <div className="col-md-6">
          {/* Card */}
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h2 className="text-center mb-4 text-primary fw-bold">Todo List</h2>

              {/* input */}
              <div className="input-group mb-4">
                <input
                  type="text"
                  className="form-control border-primary rounded-start"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  placeholder="Enter a new task"
                />
                <button
                  className="btn btn-primary px-4"
                  type="button"
                  onClick={handleAdd}
                >
                  Add+
                </button>
              </div>

              {/* Todo List */}
              <ul className="list-group">
                {todos.map((todo) => (
                  <li
                    key={todo.id}
                    className="list-group-item d-flex justify-content-between align-items-center border rounded-3 mb-2 shadow-sm"
                    style={{
                      textDecoration: todo.completed ? "line-through" : "none",
                      backgroundColor: todo.completed ? "#e9f7ef" : "white",
                      borderLeft: todo.completed ? "6px solid #28a745" : "6px solid #0d6efd",
                    }}
                  >
                    <span className="fw-semibold">{todo.text}</span>
                    <div>
                      <button
                        className={`btn btn-sm me-2 ${todo.completed ? "btn-warning" : "btn-success"}`}
                        onClick={() => dispatch(toggleTodo(todo.id))}
                      >
                        {todo.completed ? "Undo" : "Complete"}
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => dispatch(removeTodo(todo.id))}
                      >
                        Remove-
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {todos.length === 0 && (
                <p className="text-center text-muted mt-3">No tasks yet. Add one above </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
