import Sidebar from "./components/Sidebar";
import StatsCards from "./components/StatsCards";
import Tasks from "./components/Tasks";
import Assignments from "./components/Assignments";
import { useState, useEffect } from "react";
import api from "./services/api";
import TaskInput from "./components/TaskInput";

function App() {
  const [ tasks, setTasks ] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
        api.get("/tasks")
            .then((response) => {
                setTasks(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
  },[]);

  const getAllTasks = async () => {
    try {
      const response = await api.get("/tasks");

      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);

      console.log("Deleted successfully");

      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />
        <div className="flex-1 p-8">
          <StatsCards />
          <div className="grid grid-cols-2 gap-6 mt-8">
              <Tasks
                tasks={tasks}
                deleteTask={deleteTask}
                setShowPopup={setShowPopup}
              />
              <Assignments/>
          </div>
        </div>
      </div>
      {
          showPopup &&
          <TaskInput 
            setShowPopup={setShowPopup}
            getAllTasks={getAllTasks}
          />
      }
    </> 
  );
}

export default App;