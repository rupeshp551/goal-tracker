import CalendarHeatmap from 'react-calendar-heatmap'
import 'react-calendar-heatmap/dist/styles.css'

const Heatmap = ({ goals }) => {

  const counts = {}

  goals.forEach((goal) => {

    if (goal.status !== 'completed') return

    const date = goal.updatedAt.slice(0, 10)

    counts[date] = (counts[date] || 0) + 1
  })

  const heatmapData = Object.keys(counts).map((date) => ({
    date,
    count: counts[date],
  }))

  return (

    <div className='heatmap-container'>

      <h3 className='heatmap-title'>
        Task Activity
      </h3>

      <CalendarHeatmap

        startDate={
          new Date(
            new Date().setMonth(
              new Date().getMonth() - 6
            )
          )
        }

        endDate={new Date()}

        values={heatmapData}

        classForValue={(value) => {

          if (!value) {
            return 'color-empty'
          }

          if (value.count >= 4) {
            return 'color-scale-4'
          }

          if (value.count >= 3) {
            return 'color-scale-3'
          }

          if (value.count >= 2) {
            return 'color-scale-2'
          }

          return 'color-scale-1'
        }}

        tooltipDataAttrs={(value) => {

          if (!value || !value.date) {
            return {
              'data-tip': 'No activity',
            }
          }

          return {
            'data-tip': `${value.date} — ${value.count} tasks`,
          }
        }}
      />

    </div>
  )
}

export default Heatmap