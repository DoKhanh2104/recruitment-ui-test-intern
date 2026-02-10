import React, { useState } from 'react'
import type { JobApply } from '../types/job'
import { CandidateCard } from './CandidateCard'

interface KanbanColumnProps {
  title: string
  color: string
  applications: JobApply[]
}

const INITIAL_DISPLAY_COUNT = 5

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  color,
  applications,
}) => {
  const [showAll, setShowAll] = useState(false)
  const dotColorClass = color.split(' ')[0].replace('bg-', 'bg-')
  
  const displayedApplications = showAll 
    ? applications 
    : applications.slice(0, INITIAL_DISPLAY_COUNT)
  
  const hasMore = applications.length > INITIAL_DISPLAY_COUNT
  const remainingCount = applications.length - INITIAL_DISPLAY_COUNT

  return (
    <div className="min-w-[280px] md:min-w-[320px] lg:min-w-0 flex flex-col h-full snap-center">
      <div
        className={`flex items-center justify-between px-3 py-2 rounded-t-lg border-b-2 border-white/50 ${color} bg-opacity-30`}
      >
        <h3 className="text-xs font-bold uppercase tracking-wider">
          {title}{' '}
          <span className="ml-1 opacity-70">({applications.length})</span>
        </h3>
        <div className={`w-2 h-2 rounded-full ${dotColorClass}`}></div>
      </div>

      <div className="bg-gray-100/80 p-2 rounded-b-lg flex-1 min-h-[500px] max-h-[calc(100vh-250px)] border-x border-b border-gray-200/60 overflow-y-auto custom-scrollbar">
        {applications.length > 0 ? (
          <>
            {displayedApplications.map(app => (
              <CandidateCard key={app.id} application={app} />
            ))}
            
            {hasMore && (
              <button
                onClick={() => setShowAll(!showAll)}
                className="w-full py-2.5 mt-2 text-xs font-medium text-indigo-600 bg-white border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors flex items-center justify-center gap-1"
              >
                {showAll ? (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                    Show Less
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    Show {remainingCount} More
                  </>
                )}
              </button>
            )}
          </>
        ) : (
          <div className="h-32 flex items-center justify-center text-gray-400 text-xs italic border-2 border-dashed border-gray-200 rounded-lg m-2">
            No candidates
          </div>
        )}
      </div>
    </div>
  )
}
