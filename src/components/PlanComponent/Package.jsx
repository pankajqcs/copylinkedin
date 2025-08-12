import { packageCard } from '@/data/stepperData';
import React from 'react';

const Package = ({ onNext }) => {
  return (
    <div className=' py-6'>

      <div className="grid md:grid-cols-3 gap-3">
        {packageCard.map((label, idx) => (
          <div key={idx} className="border border-gray-300 h-[534px] rounded-2xl p-4 flex flex-col justify-between">
            <div className='px-3' >
              <h3 className="text-[30px] font-extrabold mb-2 ">{label.title}</h3>
              <hr className='border-dashed mt-7' />
              <p className="text-[#30333D] my-4 ">{label.desc1}.</p>
              <p className="text-[#30333D] text-[14px] mb-3">{label.desc2}.</p>
              <p className="text-[#30333D] mb-3">{label.desc3}.</p>
              <p className="text-[#30333D] mb-3">{label.desc4}.</p>
            </div>
            <div className='px-3'>
              <button
                onClick={onNext}
                className=" border border-[#30333D] w-full text-[16px] text-[#30333D] px-4 py-2 rounded"
              >
                {label.button}
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Package;
