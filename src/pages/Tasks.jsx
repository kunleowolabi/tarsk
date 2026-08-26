import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Papa from 'papaparse'
import PageToggle from '../components/PageToggle'

const STATUS_OPTIONS = ['assigned', 'in_progress', 'completed']
const PAGE_SIZE = 10

const statusLabel = (status) => {
  const labels = {
    assigned: 'Assigned',
    in_progress: 'In Progress',
    completed: 'Completed',
  }
  return labels[status] || status
}

const emptyTask = {
  title: '',
  description: '',
  status: 'assigned',
  due_date: '',
}

const Tasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState('all')
  const [showFilter, setShowFilter] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [detailTask, setDetailTask] = useState(null)
  const [editingTask, setEditingTask] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [form, setForm] = useState(emptyTask)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(0)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) setTasks(data)
    setLoading(false)
  }

  const filteredTasks =
    filterStatus === 'all'
      ? tasks
      : tasks.filter((t) => t.status === filterStatus)

  const totalPages = Math.ceil(filteredTasks.length / PAGE_SIZE)
  const paginatedTasks = filteredTasks.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  // Reset page when filter changes
  useEffect(() => {
    setPage(0)
  }, [filterStatus])

  const handleDownloadCSV = () => {
    const csv = Papa.unparse(
      filteredTasks.map((t) => ({
        Title: t.title,
        Description: t.description,
        Status: statusLabel(t.status),
        'Due Date': t.due_date
          ? new Date(t.due_date).toLocaleDateString()
          : '',
        'Created At': new Date(t.created_at).toLocaleDateString(),
      }))
    )
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'tasks.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const openCreate = () => {
    setEditingTask(null)
    setForm(emptyTask)
    setError('')
    setShowModal(true)
  }

  const openEdit = () => {
    if (!selectedId) return
    const task = tasks.find((t) => t.id === selectedId)
    if (!task) return
    setEditingTask(task)
    setForm({
      title: task.title,
      description: task.description || '',
      status: task.status,
      due_date: task.due_date ? task.due_date.slice(0, 10) : '',
    })
    setError('')
    setShowModal(true)
  }

  const handleRowClick = (taskId) => {
    setSelectedId(taskId === selectedId ? null : taskId)
  }

  const handleRowDoubleClick = (task) => {
    setDetailTask(task)
    setShowDetail(true)
  }

  const handleSave = async () => {
    if (!form.title.trim()) {
      setError('Title is required')
      return
    }
    if (!form.due_date) {
      setError('Due date is required')
      return
    }

    setSaving(true)
    setError('')

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      due_date: form.due_date,
      updated_at: new Date().toISOString(),
    }

    if (editingTask) {
      const { error } = await supabase
        .from('tasks')
        .update(payload)
        .eq('id', editingTask.id)

      if (error) {
        setError(error.message)
        setSaving(false)
        return
      }
    } else {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      payload.user_id = user.id
      payload.created_at = new Date().toISOString()

      const { error } = await supabase.from('tasks').insert([payload])

      if (error) {
        setError(error.message)
        setSaving(false)
        return
      }
    }

    setSaving(false)
    setShowModal(false)
    setSelectedId(null)
    fetchTasks()
  }

  const handleDelete = async () => {
    if (!selectedId) return
    if (!window.confirm('Delete this task?')) return
    await supabase.from('tasks').delete().eq('id', selectedId)
    setSelectedId(null)
    fetchTasks()
  }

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
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-black">Tasks</h2>
          <div className="flex items-center gap-3">
            {/* Edit */}
            <button
              onClick={openEdit}
              disabled={!selectedId}
              className={`px-4 py-2 text-sm border rounded-xl transition-colors ${
                selectedId
                  ? 'border-gray-200 text-black hover:bg-gray-50 cursor-pointer'
                  : 'border-gray-100 text-gray-300 cursor-not-allowed'
              }`}
            >
              Edit
            </button>

            {/* Delete */}
            <button
              onClick={handleDelete}
              disabled={!selectedId}
              className={`px-4 py-2 text-sm border rounded-xl transition-colors ${
                selectedId
                  ? 'border-gray-200 text-black hover:bg-gray-50 cursor-pointer'
                  : 'border-gray-100 text-gray-300 cursor-not-allowed'
              }`}
            >
              Delete
            </button>

            {/* Filter */}
            <div className="relative">
              <button
                onClick={() => setShowFilter(!showFilter)}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                {filterStatus === 'all' ? 'Filter' : statusLabel(filterStatus)}
                <span className="text-xs text-gray-400">›</span>
              </button>
              {showFilter && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                  <button
                    onClick={() => {
                      setFilterStatus('all')
                      setShowFilter(false)
                    }}
                    className={`block w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 ${
                      filterStatus === 'all' ? 'font-medium text-black' : 'text-gray-500'
                    }`}
                  >
                    All
                  </button>
                  {STATUS_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setFilterStatus(s)
                        setShowFilter(false)
                      }}
                      className={`block w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 ${
                        filterStatus === s ? 'font-medium text-black' : 'text-gray-500'
                      }`}
                    >
                      {statusLabel(s)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CSV */}
            <button
              onClick={handleDownloadCSV}
              className="px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Download
            </button>

            {/* New task */}
            <button
              onClick={openCreate}
              className="px-5 py-2 text-sm bg-black text-white rounded-xl hover:bg-gray-900 transition-colors font-medium"
            >
              New task
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="border border-gray-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 font-medium text-gray-400 w-[200px]">Title</th>
                  <th className="text-left px-6 py-4 font-medium text-gray-400">Description</th>
                  <th className="text-left px-6 py-4 font-medium text-gray-400 w-[120px]">Status</th>
                  <th className="text-left px-6 py-4 font-medium text-gray-400 w-[120px]">Due date</th>
                  <th className="text-left px-6 py-4 font-medium text-gray-400 w-[120px]">Created</th>
                </tr>
              </thead>
              <tbody>
                {paginatedTasks.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-16 text-gray-300">
                      No tasks found
                    </td>
                  </tr>
                ) : (
                  paginatedTasks.map((task) => (
                    <tr
                      key={task.id}
                      onClick={() => handleRowClick(task.id)}
                      onDoubleClick={() => handleRowDoubleClick(task)}
                      className={`border-b border-gray-100 cursor-pointer transition-colors ${
                        selectedId === task.id
                          ? 'bg-gray-100'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <td className="px-6 py-4 font-medium text-black whitespace-nowrap">
                        {task.title}
                      </td>
                      <td className="px-6 py-4 text-gray-500 truncate max-w-0">
                        {task.description}
                      </td>
                      <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                        {statusLabel(task.status)}
                      </td>
                      <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                        {task.due_date
                          ? new Date(task.due_date).toLocaleDateString('en-GB', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })
                          : '—'}
                      </td>
                      <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                        {new Date(task.created_at).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
              <p className="text-sm text-gray-400">
                {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, filteredTasks.length)} of{' '}
                {filteredTasks.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 0}
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm transition-colors ${
                    page === 0
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-black hover:bg-gray-100'
                  }`}
                >
                  ‹
                </button>
                <span className="text-sm text-gray-500">
                  {page + 1} / {totalPages}
                </span>
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page >= totalPages - 1}
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm transition-colors ${
                    page >= totalPages - 1
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-black hover:bg-gray-100'
                  }`}
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Edit/Create Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-black">
                {editingTask ? 'Edit task' : 'New task'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-black text-xl leading-none"
              >
                ×
              </button>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 px-4 py-2.5 rounded-xl mb-4">
                {error}
              </p>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black mb-1.5">Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Calibrate GT-1 sensor"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-1.5">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  placeholder="Task details..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-1.5">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {statusLabel(s)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-1.5">Due date</label>
                <input
                  type="date"
                  value={form.due_date}
                  onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2.5 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-5 py-2.5 text-sm bg-black text-white rounded-xl hover:bg-gray-900 transition-colors font-medium disabled:opacity-50"
              >
                {saving ? 'Saving...' : editingTask ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Popup */}
      {showDetail && detailTask && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-black">{detailTask.title}</h3>
              <button
                onClick={() => setShowDetail(false)}
                className="text-gray-400 hover:text-black text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-xs text-gray-400 mb-1">Description</p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {detailTask.description || 'No description'}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">Status</p>
                <p className="text-sm text-black">{statusLabel(detailTask.status)}</p>
              </div>

              <div className="flex gap-8">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Created</p>
                  <p className="text-sm text-black">
                    {new Date(detailTask.created_at).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Due date</p>
                  <p className="text-sm text-black">
                    {detailTask.due_date
                      ? new Date(detailTask.due_date).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })
                      : '—'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowDetail(false)}
                className="px-5 py-2.5 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Tasks