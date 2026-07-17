import { Clock3 } from "lucide-react";


function Tasks( {tasks, deleteTask, setShowPopup} ) {
  
  return (
    <div className="bg-white rounded-3xl shadow-md mt-3 p-6 h-[477px] overflow-y-auto">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">
          Today's Tasks
        </h2>

        <button className="text-blue-600 bg-blue-100 px-3 py-2 rounded-2xl text-sm"
                onClick={() => setShowPopup(true)}
        >
          ADD
        </button>
      </div>

      <div className="space-y-4">

        {tasks.map((task) => (

          <div
            key={task.id}
            className="border rounded-xl p-4 hover:bg-gray-50 transition"
          >

            <div className="flex justify-between">

              <h3 className="font-semibold">
                {task.title}
              </h3>

              <span
                className={`text-xs px-3 py-1 rounded-full

                ${
                  task.priority === "High"
                    ? "bg-red-100 text-red-600"

                    : task.priority === "Medium"
                    ? "bg-yellow-100 text-yellow-600"

                    : "bg-green-100 text-green-600"
                }`}
              >
                {task.priority}
              </span>

            </div>

            <div className="flex items-center justify-between gap-2 mt-3 text-gray-500 text-sm">
              
              <div className="flex items-center">
                <Clock3 size={16} />
                {task.dueDate}
              </div>
              

              <button className="bg-red-100 px-3 py-1 rounded-2xl text-red-500"
                onClick={() => deleteTask(task.id)}
              >
                delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Tasks;