import {
  ListTodo,
  Check,
  Megaphone,
  ClipboardClock,
} from "lucide-react";

const stats = [
  {
    id: 1,
    title: "Today Tasks",
    value: "3",
    icon: ListTodo,
    bg: "bg-white",
    text: "text-black",
  },
  {
    id: 2,
    title: "Completed Tasks",
    value: "0",
    icon: Check,
    bg: "bg-white",
    text: "text-black",
  },
  {
    id: 3,
    title: "Pending Tasks",
    value: "3",
    icon: Megaphone,
    bg: "bg-white",
    text: "text-black",
  },
  {
    id: 4,
    title: "Upcoming Deadlines",
    value: "3",
    icon: ClipboardClock,
    bg: "bg-white",
    text: "text-black",
    button: true,
  },
];

function StatsCards() {
  return (
    <div className="grid grid-cols-4 gap-6">

      {stats.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.id}
            className={`${card.bg} rounded-2xl p-6 shadow-sm relative`}
          >
            <Icon
              size={24}
              className="mb-8 text-gray-600 "
            />

            <h2 className={`text-4xl font-bold ${card.text}`}>
              {card.value}
            </h2>

            <p
              className={`mt-2 ${
                card.bg === "bg-blue-500"
                  ? "text-blue-100"
                  : "text-gray-500"
              }`}
            >
              {card.title}
            </p>
          </div>
        );
      })}

    </div>
  );
}

export default StatsCards;