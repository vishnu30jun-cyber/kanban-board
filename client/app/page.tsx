"use client";
import { useEffect, useState } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import Column from "@/components/Column";
import { getTasks, updateTask, createTask, reorderTasks } from "@/services/api";
import useSocket from "@/hooks/useSocket";
import { Task } from "@/types/task";

const  Home = ()=> {
  const [tasks, setTasks] = useState<Task[]>([]);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const socket = useSocket(fetchTasks);

  // group + sort
  const columns = {
    todo: tasks
      .filter((t) => t.status === "todo")
      .sort((a, b) => a.order - b.order),
    inprogress: tasks
      .filter((t) => t.status === "inprogress")
      .sort((a, b) => a.order - b.order),
    done: tasks
      .filter((t) => t.status === "done")
      .sort((a, b) => a.order - b.order),
  };

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const { source, destination } = result;

    // ✅ SAME COLUMN REORDER
    if (source.droppableId === destination.droppableId) {
      const columnTasks = tasks
        .filter((t) => t.status === source.droppableId)
        .sort((a, b) => a.order - b.order);

      const [moved] = columnTasks.splice(source.index, 1);
      columnTasks.splice(destination.index, 0, moved);

      const updatedTasks = columnTasks.map((task, index) => ({
        ...task,
        order: index,
      }));

      const newTasks = tasks.map((t) => {
        const updated = updatedTasks.find((u) => u._id === t._id);
        return updated ? updated : t;
      });

      setTasks(newTasks);

      try {
        await reorderTasks(
          updatedTasks.map((t) => ({
            _id: t._id,
            order: t.order,
          })),
        );

        socket.emit("taskUpdated");
      } catch {
        fetchTasks();
      }

      return;
    }

    // ✅ MOVE BETWEEN COLUMNS
    const task = tasks.find((t) => t._id === result.draggableId);
    if (!task) return;

    try {
      await updateTask(task._id, {
        status: destination.droppableId,
        version: task.version,
        updatedBy: "Vishnu",
      });

      socket.emit("taskUpdated");
      fetchTasks();
    } catch (err: any) {
      if (err.response?.status === 409) {
        console.error("Conflict detected!");
        fetchTasks();
      }
    }
  };

  const handleCreate = async () => {
    await createTask({
      title: "New Task",
      description: "Demo",
      status: "todo",
      order: Date.now(),
    });

    fetchTasks();
  };

  return (
    <div className="p-5">
      <button
        onClick={handleCreate}
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Task
      </button>

      <h1 className="text-2xl font-bold mb-4">Kanban Board</h1>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4">
          <Column title="To Do" tasks={columns.todo} droppableId="todo" />
          <Column
            title="In Progress"
            tasks={columns.inprogress}
            droppableId="inprogress"
          />
          <Column title="Done" tasks={columns.done} droppableId="done" />
        </div>
      </DragDropContext>
    </div>
  );
}


export default Home