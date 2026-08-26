import { useEffect, useState, useRef } from 'react'
import { supabase } from '../lib/supabaseClient'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import PageToggle from '../components/PageToggle'

const Overview = () => {
  const [tasks, setTasks] = useState([])
  const [meetings, setMeetings] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [popupDay, setPopupDay] = useState(null)
  const [popupPos, setPopupPos] = useState({ top: 0, left: 0 })
  const calendarRef = useRef(null)
  const popupRef = useRef(null)

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        !e.target.closest('[data-calendar-day]')
      ) {
        setPopupDay(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const fetchData = async () => {
    const [tasksRes, meetingsRes] = await Promise.all([
      supabase.from('tasks').select('*').order('due_date', { ascending: true }),
      supabase.from('meetings').select('*').order('meeting_date', { ascending: true }),
    ])

    if (!tasksRes.error) setTasks(tasksRes.data)
    if (!meetingsRes.error) setMeetings(meetingsRes.data)
    setLoading(false)
  }

  const total = tasks.length
  const completed = tasks.filter((t) => t.status === 'completed').length
  const assigned = tasks.filter((t) => t.status === 'assigned').length
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length
  const overdue = tasks.filter(
    (t) => new Date(t.due_date) < new Date() && t.status !== 'completed'
  ).length
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  const chartData = [
    { name: 'Completed', value: completed },
    { name: 'In Progress', value: inProgress },
    { name: 'Assigned', value: assigned },
  ]

  const COLORS = ['#000000', '#555555', '#bbbbbb']

  const urgentTasks = tasks
    .filter((t) => t.status !== 'completed')
    .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
    .slice(0, 7)

  // Calendar helpers
  const today = new Date()
  const currentMonth = selectedDate.getMonth()
  const currentYear = selectedDate.getFullYear()

  const firstDay = new Date(currentYear, currentMonth, 1).getDay()
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()

  const monthName = selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })

  const calendarDays = []
  for (let i = 0; i < firstDay; i++) calendarDays.push(null)
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i)

  const getMeetingsForDay = (day) => {
    if (!day) return []
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return meetings.filter((m) => m.meeting_date === dateStr)
  }

  const isToday = (day) => {
    return (
      day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    )
  }

  const isSelected = (day) => day === popupDay

  const hasMeeting = (day) => getMeetingsForDay(day).length > 0

  const prevMonth = () => {
    setSelectedDate(new Date(currentYear, currentMonth - 1, 1))
    setPopupDay(null)
  }
  const nextMonth = () => {
    setSelectedDate(new Date(currentYear, currentMonth + 1, 1))
    setPopupDay(null)
  }

  const handleDayClick = (day, e) => {
    if (!day) return
    const dayMeetings = getMeetingsForDay(day)
    if (dayMeetings.length === 0) {
      setPopupDay(null)
      return
    }

    const rect = e.currentTarget.getBoundingClientRect()
    const calRect = calendarRef.current.getBoundingClientRect()

    setPopupPos({
      top: rect.bottom - calRect.top + 8,
      left: rect.left - calRect.left + rect.width / 2,
    })
    setPopupDay(day)
  }

  const formatTime = (time) => {
    const [h, m] = time.split(':')
    const hour = parseInt(h)
    const ampm = hour >= 12 ? 'pm' : 'am'
    const display = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour
    return `${display}:${m} ${ampm}`
  }

  const popupMeetings = popupDay ? getMeetingsForDay(popupDay) : []

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <p className="text-gray-400 text-sm">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <PageToggle />

      <main className="max-w-7xl mx-auto px-8 py-8">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-black mb-1">Dashboard</h2>
          <p className="text-gray-400 text-sm">
            You have {total - completed} pending tasks and {overdue} overdue
          </p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-5 mb-10">
          {[
            { label: 'Total tasks', value: total },
            { label: 'Completed', value: completed },
            { label: 'In progress', value: inProgress },
            { label: 'Overdue', value: overdue },
          ].map((card) => (
            <div
              key={card.label}
              className="border border-gray-200 rounded-2xl p-6 hover:border-black transition-colors"
            >
              <p className="text-sm text-gray-400 mb-3">{card.label}</p>
              <p className="text-4xl font-bold text-black">{card.value}</p>
            </div>
          ))}
        </div>

        {/* Bottom row — same height */}
        <div className="grid grid-cols-3 gap-6">
          {/* Donut chart */}
          <div className="border border-gray-200 rounded-2xl p-6 flex flex-col" style={{ height: '420px' }}>
            <h3 className="text-sm font-semibold text-black mb-2">Completion rate</h3>
            <div className="relative flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius="35%"
                    outerRadius="80%"
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={entry.name} fill={COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-3xl font-bold text-black">{completionRate}%</p>
              </div>
            </div>
            <div className="flex justify-center gap-5 mt-2">
              {chartData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-xs text-gray-400">
                    {entry.name} ({entry.value})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Urgent tasks */}
          <div className="border border-gray-200 rounded-2xl p-6 flex flex-col" style={{ height: '420px' }}>
            <h3 className="text-sm font-semibold text-black mb-5">Urgent tasks</h3>
            {urgentTasks.length === 0 ? (
              <p className="text-xs text-gray-300">No pending tasks</p>
            ) : (
              <div className="flex-1 overflow-y-auto">
                {urgentTasks.map((task, i) => {
                  const isOverdueTask = new Date(task.due_date) < new Date()
                  return (
                    <div
                      key={task.id}
                      className={`flex items-center justify-between py-3 ${
                        i < urgentTasks.length - 1 ? 'border-b border-gray-100' : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1 mr-4">
                        <p className="text-sm font-medium text-black truncate">
                          {task.title}
                        </p>
                        <p className="text-xs text-gray-400 truncate">{task.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p
                          className={`text-xs font-medium ${
                            isOverdueTask ? 'text-black' : 'text-gray-400'
                          }`}
                        >
                          {new Date(task.due_date).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </p>
                        {isOverdueTask && (
                          <span className="text-[10px] text-gray-400">overdue</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Calendar */}
          <div
            ref={calendarRef}
            className="relative border border-gray-200 rounded-2xl p-6 flex flex-col"
            style={{ height: '420px' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold text-black">{monthName}</h3>
              <div className="flex gap-2">
                <button
                  onClick={prevMonth}
                  className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 text-sm"
                >
                  ‹
                </button>
                <button
                  onClick={nextMonth}
                  className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 text-sm"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-1">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                <div key={d} className="text-center text-xs text-gray-300 py-1">
                  {d}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 flex-1 content-start">
              {calendarDays.map((day, i) =>
                day ? (
                  <button
                    key={i}
                    data-calendar-day
                    onClick={(e) => handleDayClick(day, e)}
                    className={`relative w-full aspect-square flex items-center justify-center text-sm rounded-full transition-all hover:bg-gray-100 cursor-pointer
                      ${isToday(day) && !isSelected(day) ? 'text-black font-bold' : ''}
                      ${isSelected(day) ? 'bg-black text-white font-medium' : 'text-gray-600'}
                    `}
                  >
                    {day}
                    {hasMeeting(day) && !isSelected(day) && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-black" />
                    )}
                  </button>
                ) : (
                  <div key={i} />
                )
              )}
            </div>

            {/* Meeting popup */}
            {popupDay && popupMeetings.length > 0 && (
              <div
                ref={popupRef}
                className="absolute z-20 bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-64"
                style={{
                  top: popupPos.top,
                  left: `clamp(16px, ${popupPos.left - 128}px, calc(100% - 272px))`,
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-black">
                    {new Date(currentYear, currentMonth, popupDay).toLocaleDateString('en-GB', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'long',
                    })}
                  </p>
                  <button
                    onClick={() => setPopupDay(null)}
                    className="text-gray-400 hover:text-black text-lg leading-none"
                  >
                    ×
                  </button>
                </div>
                <div className="space-y-2">
                  {popupMeetings.map((m) => (
                    <div key={m.id} className="flex items-start gap-3 py-1.5">
                      <div className="w-0.5 min-h-[32px] bg-black rounded-full mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-black">{m.title}</p>
                        <p className="text-xs text-gray-400">
                          {formatTime(m.start_time)} – {formatTime(m.end_time)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Overview