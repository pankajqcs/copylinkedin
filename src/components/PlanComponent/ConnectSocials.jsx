import { platFromData } from '@/data/platform.data'
import React from 'react'
import AddAccountCard from '../AccountComponents/AddAccountCard'
import { FaArrowLeft } from 'react-icons/fa6';

const ConnectSocials = ({ onBack }) => {
  return (
    <>
      <div className='flex gap-5 my-5'>
        {
          platFromData.map((data, index) => {
            return (
              <AddAccountCard key={index} data={data} />
            )
          })
        }
      </div>

      <div>

        <button onClick={onBack} className='border p-2 flex gap-3 items-center justify-center rounded-lg px-10'><FaArrowLeft />back</button>
      </div>
    </>
  )
}

export default ConnectSocials