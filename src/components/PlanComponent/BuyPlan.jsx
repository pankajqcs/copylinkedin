import { BuyPlanData } from '@/data/stepperData'
import React from 'react'
import { FaCheck } from 'react-icons/fa6'

const BuyPlan = ({ onNext }) => {
  return (
    <>
      <div className="grid md:grid-cols-3 gap-4">
        {BuyPlanData.map((data, index) => (
          <div
            key={index}
            className={`border border-gray-300 h-[490px] rounded-2xl p-4 flex flex-col justify-between
                       ${index === 1 ? 'bg-[#30333D] text-white' : ''}`}
          >
            <div className="px-3">
              <h2 className='text-[21px] font-bold'>
                {data.title}
                <br />
                <span className="text-[40px]">{data.price}</span>/Month
              </h2>
              <hr className="border-dashed mt-7 mb-4" />
              <p>{data.desc}</p>
              <ul className="text-[14px] space-y-3 mt-3">
                {data.list.map((item, idx) => (
                  <li key={idx} className="flex gap-2 items-center">
                    <FaCheck />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-3">
              <button
                onClick={onNext}
                className={`border border-[#30333D] w-full text-[16px] text-[#30333D] px-4 py-2 rounded ${index === 1 ? 'bg-white border-white' : ''
                  }`}
              >
                {data.button}
              </button>
            </div>
          </div>
        ))}
      </div>


    </>
  )
}

export default BuyPlan