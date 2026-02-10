import React from 'react'
import type { Job } from '../types/job'

interface JobHeaderProps {
  job: Job
}

export const JobHeader: React.FC<JobHeaderProps> = ({ job }) => {
  const locationTypeMap: Record<string, string> = {
    IN_OFFICE: 'On-site',
    REMOTE: 'Remote',
    HYBRID: 'Hybrid',
  }

  const jobTypeMap: Record<string, string> = {
    full_time: 'Full-time',
    part_time: 'Part-time',
    contract: 'Contract',
    internship: 'Internship',
  }

  return (
    <div className="mb-6 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold text-gray-900">
            {job.title || 'Fullstack Developer Intern'}
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
            ACTIVE
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          {job.location && (
            <span className="flex items-center gap-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {job.location}
            </span>
          )}
          {job.locationType && (
            <span>{locationTypeMap[job.locationType] || job.locationType}</span>
          )}
          {job.jobType && (
            <span className="flex items-center gap-1">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {jobTypeMap[job.jobType] || job.jobType}
            </span>
          )}
          <span className="text-gray-300">|</span>
          <span className="font-mono text-gray-400">
            #JOB-{job.id.substring(0, 6)}
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <button className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          View Details
        </button>
        <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm transition-all hover:shadow-md">
          Share Job
        </button>
      </div>
    </div>
  )
}
