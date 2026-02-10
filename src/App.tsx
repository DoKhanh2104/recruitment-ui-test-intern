import { useQuery } from '@tanstack/react-query'
import { fetchJobs } from './services/fetchJobs'
import type { JobApply } from './types/job'
import { JobHeader } from './components/JobHeader'
import { KanbanColumn } from './components/KanbanColumn'

const COLUMNS: {
  id: string
  label: string
  color: string
}[] = [
  {
    id: 'UNDER_REVIEW',
    label: 'Under Review',
    color: 'bg-indigo-100 text-indigo-800',
  },
  {
    id: 'INTERVIEWING',
    label: 'Interviewing',
    color: 'bg-sky-100 text-sky-800',
  },
  { id: 'OFFERING', label: 'Offering', color: 'bg-amber-100 text-amber-800' },
  {
    id: 'EMAIL_SENT',
    label: 'Email Sent',
    color: 'bg-purple-100 text-purple-800',
  },
  { id: 'REJECTED', label: 'Rejected', color: 'bg-rose-100 text-rose-800' },
]

function App() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['jobs'],
    queryFn: fetchJobs,
    staleTime: 1000 * 60 * 5,
  })

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )

  if (isError)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-red-500">
        Failed to load data. Please try again.
      </div>
    )

  const currentJob = data?.jobs[0]

  const getCandidatesByStatus = (status: string): JobApply[] => {
    if (!currentJob) return []
    return currentJob.jobApplies.filter(app => app.status === status)
  }

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-8 font-sans">
      <div className="max-w-[1600px] mx-auto">
        {currentJob && <JobHeader job={currentJob} />}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 overflow-x-auto pb-4 snap-x">
          {COLUMNS.map(col => (
            <KanbanColumn
              key={col.id}
              title={col.label}
              color={col.color}
              applications={getCandidatesByStatus(col.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
