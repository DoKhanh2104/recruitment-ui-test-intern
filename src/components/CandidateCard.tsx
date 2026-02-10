import React from 'react'
import type { JobApply } from '../types/job'

interface CandidateCardProps {
  application: JobApply
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  application,
}) => {
  const { talent, recruiterData, status, createdAt } = application
  const { matchScore } = recruiterData

  const getStatusBadge = () => {
    const statusMap: Record<string, { label: string; className: string }> = {
      UNDER_REVIEW: {
        label: 'Under Review',
        className: 'bg-blue-100 text-blue-700',
      },
      INTERVIEWING: {
        label: 'Interviewing',
        className: 'bg-purple-100 text-purple-700',
      },
      OFFERING: { label: 'Offering', className: 'bg-green-100 text-green-700' },
      EMAIL_SENT: {
        label: 'Email Sent',
        className: 'bg-yellow-100 text-yellow-700',
      },
    }
    return statusMap[status] || null
  }

  const statusBadge = getStatusBadge()
  const daysAgo = Math.floor(
    (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="bg-white p-3 rounded-lg shadow-sm mb-3 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
      {talent.status === 'NEW_PROFILE' && (
        <span className="bg-lime-100 text-lime-700 text-[10px] font-bold px-2 py-0.5 rounded-full mb-2 inline-block">
          NEW
        </span>
      )}

      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <h3 className="font-bold text-gray-800 text-sm group-hover:text-blue-600 transition-colors">
            {talent.name || talent.user.name || 'Unknown'}
          </h3>
          <p className="text-xs text-gray-500 mt-1">{talent.user.email}</p>
          <div className="flex items-center gap-2 mt-2">
            <span
              className={
                matchScore >= 80
                  ? 'text-green-600 font-semibold text-xs'
                  : matchScore >= 60
                    ? 'text-orange-500 font-semibold text-xs'
                    : 'text-red-500 font-semibold text-xs'
              }
            >
              {matchScore}% Match
            </span>
            {statusBadge && (
              <span
                className={`${statusBadge.className} text-[10px] font-medium px-2 py-0.5 rounded-full`}
              >
                {statusBadge.label}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 pt-2 border-t border-gray-50 text-[10px] text-gray-400">
        <span>Applied {daysAgo} days ago</span>
      </div>
    </div>
  )
}
