import apiClient from '../lib/axios.ts'
import type { JobResponse } from '../types/job.ts'

export const fetchJobs = async (): Promise<JobResponse> => {
  const { data } = await apiClient.get<JobResponse>('')
  return data
}
