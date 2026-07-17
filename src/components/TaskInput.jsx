import { useState } from "react";
import api from "../services/api";


function TaskInput({ setShowPopup, getAllTasks }) {
    const [title, setTitle] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [priority, setPriority] = useState("High");

    const saveTask = async () => {
        const task = {
            title,
            dueDate,
            priority
        };

        try {
            await api.post("/tasks", task);

            getAllTasks();

            setShowPopup(false);
        } catch(error) {
            console.log(error);
        }
    };

    const handleSave = () => {
        saveTask();
        setShowPopup(false);
    };

    return (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center">

            <div className="bg-white rounded-2xl p-8 w-[450px] shadow-xl">

                <h2 className="text-2xl font-bold mb-6">
                    Add Task
                </h2>

                <input
                    type="text"
                    placeholder="Task Title"
                    className="w-full border rounded-lg p-3 mb-4"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    type="date"
                    className="w-full border rounded-lg p-3 mb-4"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <select
                    className="w-full border rounded-lg p-3 mb-6"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>

                <div className="flex justify-end gap-3">

                    <button
                        className="px-4 py-2 rounded-lg bg-gray-200"
                        onClick={() => setShowPopup(false)}
                    >
                        Cancel
                    </button>

                    <button
                        className="px-4 py-2 rounded-lg bg-blue-600 text-white"
                        onClick={handleSave}
                    >
                        Save
                    </button>

                </div>

            </div>

        </div>
    );
}

export default TaskInput;