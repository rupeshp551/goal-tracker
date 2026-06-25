import { useState } from "react"
import { useDispatch } from "react-redux"
import { createGoal } from "../features/goals/goalSlice"
import { toast } from "react-toastify"

const GoalForm = () => {

  const [text, setText] = useState("")
  const [priority, setPriority] = useState("")

  const dispatch = useDispatch()

  const onSubmit = (e) => {

    e.preventDefault()

    if (text.trim() === "") {
      toast.error("Task cannot be empty")
      return
    }

    if (priority === "") {
      toast.error("Please select a priority")
      return
    }

    dispatch(
      createGoal({
        text: text.trim(),
        status: "pending",
        priority,
      })
    )

    toast.success("Goal added successfully")

    setText("")
    setPriority("")
  }

  return (
    <section className="form">

      <form onSubmit={onSubmit}>

        <div className="form-group">

          <label htmlFor="text">
            Goal
          </label>

          <input
            type="text"
            name="text"
            id="text"
            value={text}
            placeholder="Enter your goal"
            onChange={(e) => setText(e.target.value)}
          />

        </div>

        <div className="form-group">

          <label htmlFor="priority">
            Priority
          </label>

          <select
            name="priority"
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="" disabled>
              Select Priority
            </option>

            <option value="low">
              Low
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="high">
              High
            </option>

          </select>

        </div>

        <div className="form-group">

          <button
            className="btn btn-block"
            type="submit"
          >
            Add Goal
          </button>

        </div>

      </form>

    </section>
  )
}

export default GoalForm