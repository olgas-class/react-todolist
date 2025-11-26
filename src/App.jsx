import "./App.css";
import { tasks } from "./assets/tasks";

function App() {
  console.log(tasks);
  return (
    <>
      <div className="container py-5">
        <h1>I miei task</h1>
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <h3>{task.title}</h3>
              <p>priorità : {task.priority}</p>
              <p>tempo stimato: {task.estimatedTime}</p>
              <p>{task.estimatedTime >= 90 ? "task lungo" : "task corto"}</p>
              <span
                className={`badge ${
                  task.state === "completed"
                    ? "text-bg-success"
                    : "text-bg-warning"
                }`}
              >
                {task.state}
              </span>
            </li>
            //se il tempo stimato è >= 90 stampare in pagina "task lungo" altrimenti "task corto"
            // Se il task è completato metti la classe text-bg-success altrimenti text-bg-warning
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
