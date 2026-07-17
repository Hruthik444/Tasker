import { FileText } from "lucide-react";

const assignments = [
  {
    id: 1,
    subject: "Machine Learning",
    due: "Tomorrow",
  },
  {
    id: 2,
    subject: "Database Management",
    due: "2 Days Left",
  },
  {
    id: 3,
    subject: "Operating Systems",
    due: "5 Days Left",
  },
];

function Assignments() {
  return (
    <div className="bg-white rounded-3xl shadow-md mt-3 p-6 h-[477px">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-semibold">
          Upcoming Assignments
        </h2>

        <button className="text-blue-600 text-sm">
          View All
        </button>

      </div>

      <div className="space-y-4">

        {assignments.map((assignment) => (

          <div
            key={assignment.id}
            className="flex justify-between items-center border rounded-xl p-4 hover:bg-gray-50 transition"
          >

            <div className="flex items-center gap-4">

              <div className="bg-blue-100 p-3 rounded-xl">
                <FileText
                  size={20}
                  className="text-blue-600"
                />
              </div>

              <div>

                <h3 className="font-semibold">
                  {assignment.subject}
                </h3>

                <p className="text-sm text-gray-500">
                  Due : {assignment.due}
                </p>

              </div>

            </div>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
              Open
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Assignments;