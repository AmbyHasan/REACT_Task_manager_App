import {useState  ,useEffect} from 'react'
import './App.css'
import NavBar from './components/NavBar'
import { v4 as uuidv4 } from 'uuid';





function App() {

  const [task , setTask] =useState("")
  const [tasks , setTasks] =useState([])   // Array of tasks
  const [editId, setEditId] = useState(null);
  const [firstLoad, setFirstLoad] = useState(true);

   
  // Load from localStorage
  useEffect(() => {
    let taskstring = localStorage.getItem("tasks");
    if (taskstring) {
      setTasks(JSON.parse(taskstring));
    }
      setFirstLoad(false);

  }, []);

  // Save to localStorage whenever tasks change
  useEffect(() => {
     if (!firstLoad) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  }, [tasks , firstLoad]);

  // Input change handler
  const handleChange = (e) => {
    setTask(e.target.value);
  };

  // Add / Update task handler
  const handleAdd = () => {
    if (task.trim() === "") return;

    if (editId) {
      // Update existing task
      const updatedTasks = tasks.map((item) =>
        item.id === editId ? { ...item, task } : item
      );
      setTasks(updatedTasks);
      setEditId(null); // exit edit mode
    } else {
      // Add new task
      setTasks([...tasks, { id: uuidv4(), task, isCompleted: false }]);
    }

    setTask(""); // Clear input
  };

  const handleDelete = (id) => {
    const confirmdlt = window.confirm("Are you sure you want to delete this task?");
    if (confirmdlt) {
      setTasks(tasks.filter((item) => item.id !== id));
    }
  };

  const handleEdit = (id) => {
    let t = tasks.find((item) => item.id === id);
    setTask(t.task); // put old value in input
    setEditId(id);   // mark this task as editing
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;

    let index = tasks.findIndex((item) => item.id === id);
    let newTasks = [...tasks];
    newTasks[index].isCompleted = !newTasks[index].isCompleted;
    setTasks(newTasks);
  };
  return (
  <div className="min-h-screen min-w-screen bg-pink-300">
      <NavBar />
      <div className="container mx-auto bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 my-5 p-5 rounded-xl">
        <div className="addTasks my-5">
          <h2 className="text-ls font-bold">Add your Tasks</h2>
          <input
           placeholder="Enter your task..."
            onChange={handleChange}
            value={task}
            className="bg-white p-1 w-3/4"
            type="text"
          />
          <button
            onClick={handleAdd}
            className="bg-pink-400 rounded-md p-1 px-3 hover:bg-pink-800 text-white font-bold m-6 cursor-pointer"
          >
            {editId ? "Update Task" : "Add Task"}
          </button>
        </div>

        <h1 className="text-xl font-bold">Your Tasks</h1>
        <div className="tasks">
          {tasks.length === 0 && <div>No Tasks to display</div>}
          {tasks.map((item) => (
            <div
              key={item.id}
              className="item flex w-1/2 justify-between items-center"
            >
              <input
                onChange={handleCheckbox}
                type="checkbox"
                checked={item.isCompleted}
                name={item.id}
              />
              <div className={item.isCompleted ? "line-through" : ""}>
                {item.task}
              </div>
              <div className="buttons">
                <button
                  onClick={() => handleEdit(item.id)}
                  className="bg-pink-400 rounded-md p-1 px-3 hover:bg-pink-800 text-white font-bold m-3"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-pink-400 rounded-md p-1 px-3 hover:bg-pink-800 text-white font-bold m-3"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    
  );
}





export default App
