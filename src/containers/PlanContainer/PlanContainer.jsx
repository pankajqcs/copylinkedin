'use client'
import React, { useState } from 'react';

// Step Components
import Package from '@/components/PlanComponent/Package';
import BasicDetails from '@/components/PlanComponent/BasicDetails';
import BuyPlan from '@/components/PlanComponent/BuyPlan';
import ConnectSocials from '@/components/PlanComponent/ConnectSocials';
import { IoIosCheckmarkCircle } from 'react-icons/io';


const steps = ["Choose Your Package", "Basic Details", "Buy Your Plan", "Connect Your Social's"];
export default function PlanContainer() {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    };
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: return <Package onNext={handleNext} />;
      case 1: return <BasicDetails onNext={handleNext} onBack={handleBack} />;
      case 2: return <BuyPlan onNext={handleNext} onBack={handleBack} />;
      case 3: return <ConnectSocials onBack={handleBack} />;
      default: return null;
    }
  };

  const heading = [
    "Where do you fit in our squad?",
    "Quick Company Snapshot",
    "Select plan that help's grow",
    "Connect your Social Media Account"
  ]
  const desc = [
    "Let us know so we can build your perfect toolkit.",
    "Fill in these fields to help us understand your needs:",
    "Read all plans or contact us we will guide you better.",
    "Link your social media profiles to start managing your content across all platforms"
  ]

  return (
    <>

      <div className="w-[90%] bg-white mx-auto px-4 py-10">
        <h2 className="text-[30px] font-bold ">{heading[currentStep]}</h2>
        <p className="text-[#484848] text-[22px] mb-4">{desc[currentStep]}</p>
        {/* -----------stepper-------- */}
        <div className="flex items-center justify-between  gap-2 mb-8 ">
          {steps.map((label, index) => (
            <div key={index} className="flex flex-col  w-full  ">
              <div
                className={`rounded-full  h-1 mb-2 
                  ${index < currentStep ? 'bg-gray-400' : index == currentStep ? "bg-blue-400" : "bg-gray-200"}
                  `}
              />
              <div className='flex flex-row gap-4 px-1 '>
                <div className={`w-4 h-4  rounded-full ${index < currentStep ? 'bg-white' : index == currentStep ?
                  "bg-blue-400 flex justify-center items-center" : "bg-gray-300 "}`}>
                  {/* <div className='h-1 w-1 bg-white rounded-full justify-center items-center group'> */}
                  {index < currentStep && <IoIosCheckmarkCircle className='h-6 w-6 text-gray-400 ' />}

                </div>
                <p className={`text-sm text-center ${index === currentStep ? 'font-bold' : 'text-gray-500'}`}>
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ----------Content-------- */}
        {renderStep()}
      </div>
    </>
  );
}
