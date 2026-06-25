import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { toast } from 'react-toastify'

import GoalForm from '../components/GoalForm'
import Heatmap from '../components/Heatmap'
import Spinner from '../components/Spinner'
import GoalItem from '../components/GoalItem'

import { getGoals, reset } from '../features/goals/goalSlice'

function Dashboard() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { user } = useSelector((state) => state.auth)

  const {
    goals,
    isLoading,
    isError,
    message,
  } = useSelector((state) => state.goals)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortType, setSortType] = useState('newest')

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1)
  const goalsPerPage = 6

  useEffect(() => {

    if (isError) {
      toast.error(message)
    }

    if (!user) {
      navigate('/login')
      return
    }

    dispatch(getGoals())

    return () => {
      dispatch(reset())
    }

  }, [user, navigate, isError, message, dispatch])

  // Reset page when filters/search/sort changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, statusFilter, sortType])

  const filteredGoals = goals

    .filter((goal) => {

      const matchesSearch = goal.text
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

      const matchesStatus =
        statusFilter === 'all'
          ? true
          : goal.status === statusFilter

      return matchesSearch && matchesStatus
    })

    .sort((a, b) => {

      if (sortType === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt)
      }

      if (sortType === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt)
      }

      if (sortType === 'alphabetical') {
        return a.text.localeCompare(b.text)
      }

      if (sortType === 'priority') {

        const priorityOrder = {
          high: 3,
          medium: 2,
          low: 1,
        }

        return (
          priorityOrder[b.priority] -
          priorityOrder[a.priority]
        )
      }

      return 0
    })

  // Pagination Logic
  const indexOfLastGoal = currentPage * goalsPerPage
  const indexOfFirstGoal = indexOfLastGoal - goalsPerPage

  const currentGoals = filteredGoals.slice(
    indexOfFirstGoal,
    indexOfLastGoal
  )

  const totalPages = Math.ceil(
    filteredGoals.length / goalsPerPage
  )

  if (isLoading) {
    return <Spinner />
  }

  return (
    <>
      <section className='heading'>

        <h1>
          Welcome {user && user.name}
        </h1>

        <p>
          Goals Dashboard
        </p>

      </section>

      <GoalForm />

      <Heatmap goals={goals} />

      <section className='content'>

        <div className='filters'>

          <input
            type='text'
            placeholder='Search tasks...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='search-input'
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value='all'>All</option>
            <option value='pending'>Pending</option>
            <option value='in-progress'>In Progress</option>
            <option value='completed'>Completed</option>
          </select>

          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value='newest'>Newest</option>
            <option value='oldest'>Oldest</option>
            <option value='priority'>Priority</option>
            <option value='alphabetical'>A-Z</option>
          </select>

        </div>

        {currentGoals.length > 0 ? (

          <div className='goals'>

            {currentGoals.map((goal) => (

              <GoalItem
                key={goal._id}
                goal={goal}
              />

            ))}

          </div>

        ) : (

          <h3>
            No matching goals found
          </h3>

        )}

        {totalPages > 1 && (

          <div className='pagination'>

            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  prev > 1 ? prev - 1 : prev
                )
              }
            >
              Prev
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  prev < totalPages ? prev + 1 : prev
                )
              }
            >
              Next
            </button>

          </div>

        )}

      </section>

    </>
  )
}

export default Dashboard