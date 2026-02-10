export type ApplicationStatus =
  | 'NEW_PROFILE'
  | 'UNDER_REVIEW'
  | 'INTERVIEW'
  | 'OFFER'
  | 'HIDE'
  | 'REJECTED'

export interface User {
  id: string
  email: string
  avatar: string | null
  name?: string
}

export interface Talent {
  id: string
  name?: string
  user: User
  status: string
}

export interface RecruiterData {
  id: string
  matchScore: number
  fitAssessment: boolean
  summary: string
}

export interface JobApply {
  id: string
  status: string
  createdAt: string
  talent: Talent
  recruiterData: RecruiterData
}

export interface Job {
  id: string
  title?: string
  about: string
  benefits: string
  createdAt: string
  location?: string
  locationType?: string
  jobType?: string
  jobApplies: JobApply[]
}

export interface JobResponse {
  jobs: Job[]
}
