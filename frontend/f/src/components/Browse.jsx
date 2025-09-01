import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import useGetAllJobs from '@/hooks/useGetAllJobs';
import { motion } from 'framer-motion';

const Browse = () => {
  useGetAllJobs();
  const { allJobs } = useSelector(store => store.job);
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    }
  }, [])

  return (
    <div>
      {/* Navbar slides in from left */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Navbar />
      </motion.div>

      <div className='max-w-7xl mx-auto my-10'>
        {/* Search Result slides in from right AFTER Navbar */}
        <motion.h1
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }} // reduced duration, still after navbar
          className='font-bold text-xl my-18'
        >
          Search Results ({allJobs.length})
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.7 }} // quicker entry
          className='grid grid-cols-3 gap-4'
        >
          {allJobs.map((job) => (
            <Job key={job._id} job={job} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Browse
