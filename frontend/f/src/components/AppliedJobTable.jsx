import React from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
  const {allAppliedJobs} = useSelector(store=>store.job);
  return (
    <div className="rounded-xl border border-gray-200 overflow-hidden shadow-sm mt-6">
      <Table className="w-full border-separate border-spacing-y-2">
        <TableCaption className="text-gray-500 text-sm mt-4">
          A list of your applied jobs
        </TableCaption>
        <TableHeader className="bg-gray-100">
          <TableRow>
            <TableHead className="text-gray-600">Date</TableHead>
            <TableHead className="text-gray-600">Job Role</TableHead>
            <TableHead className="text-gray-600">Company</TableHead>
            <TableHead className="text-gray-600 text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {
          allAppliedJobs.length <= 0 ? <span>you haven't applied to any job yet</span> : allAppliedJobs.map((appliedJob) => (
            <TableRow key={appliedJob._id} className="bg-white hover:bg-gray-50 rounded-lg shadow-sm">
            <TableCell className="text-gray-700 rounded-l-lg">{appliedJob.createdAt.split("T")[0]}</TableCell>
            <TableCell className="text-gray-700">{appliedJob.job?.title}</TableCell>
            <TableCell className="text-gray-700">{appliedJob.job?.company?.name}</TableCell>
            <TableCell className="text-right rounded-r-lg">
              <Badge className={`${appliedJob?.status == "rejected" ? 'bg-red-400' : appliedJob.status == "pending" ? 'bg-gray-400' : 'bg-green-400'}`}>
                {appliedJob.status.toUpperCase()}
              </Badge>
            </TableCell>
          </TableRow>
          
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default AppliedJobTable
