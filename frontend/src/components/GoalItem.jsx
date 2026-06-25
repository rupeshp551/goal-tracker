import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteGoal, updateGoal } from "../features/goals/goalSlice";
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { toast } from "react-toastify";

const GoalItem = ({ goal }) => {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);

  const [text, setText] = useState(goal.text);
  const [status, setStatus] = useState(goal.status);
  const [priority, setPriority] = useState(goal.priority);

  const handleUpdate = () => {
    if (text.trim() === "") {
      toast.error("Task cannot be empty");
      return;
    }

    dispatch(
      updateGoal({
        id: goal._id,
        goalData: {
          text: text.trim(),
          status,
          priority,
        },
      }),
    );

    toast.success("Goal updated successfully");
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this goal?")) {
      dispatch(deleteGoal(goal._id));
      toast.success("Goal deleted successfully");
    }
  };

  const statusColor = {
    pending: "#f59e0b",
    "in-progress": "#3b82f6",
    completed: "#10b981",
  };

  return (
    <div className="goal">
      <div>{new Date(goal.createdAt).toLocaleString("en-US")}</div>

      {!isEditing ? (
        <>
          <h2>{goal.text}</h2>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            <span
              style={{
                padding: "4px 8px",
                borderRadius: "6px",
                background: statusColor[goal.status],
                color: "white",
                fontSize: "12px",
              }}
            >
              {goal.status}
            </span>

            <span className={`priority ${goal.priority}`}>{goal.priority}</span>
          </div>

          <div>
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              <MdEdit />
            </button>
          </div>
        </>
      ) : (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button className="edit-btn" onClick={handleUpdate}>
            Save
          </button>
        </>
      )}

      <MdDelete onClick={handleDelete} className="close" />
    </div>
  );
};

export default GoalItem;
