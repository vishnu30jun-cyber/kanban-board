import { useState } from "react";
import { Task } from "@/types/task";
import { getAuditLogs } from "@/services/api";
const TaskCard = ({ task }: { task: Task }) => {

  const [logs, setLogs] = useState<any[]>([]);

  const handleViewLogs = async () => {
    const res = await getAuditLogs(task._id);
    setLogs(res.data);
  };
  return (
    <div className="p-3 mb-2 bg-white shadow rounded">
      <h4 className="font-bold">{task.title}</h4>
      <p className="text-sm">{task.description}</p>

      <button onClick={handleViewLogs} className="text-blue-500 text-xs mt-1">
        View History
      </button>

      {logs.map((log, i) => (
        <div key={i} className="text-xs text-gray-500">
          {log.fromStatus} → {log.toStatus} by {log.user}
        </div>
      ))}
    </div>
  );
};

export default TaskCard;



