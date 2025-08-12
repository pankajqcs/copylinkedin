'use client';
import { useState } from 'react';
import AutomationItem from '@/components/AutomationItem';
import CreateAutomationModal from '@/components/CreateAutomationModal';

const tabs = ['All', 'Active', 'Inactive', 'Manual', 'Error'];

export default function AutomationPage({ automationData }) {
  const [activeTab, setActiveTab] = useState('All');
  const [showModal, setShowModal] = useState(false);

  const filteredData = automationData.filter(item =>
    activeTab === 'All' ? true : item.status === activeTab.toLowerCase()
  );

  return (
    <>
      <div className="p-4  mt-10 mx-5 bg-[#FFFFFF] min-h-screen ">
        {/* Tabs */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-2 text-sm">
            <div className=' bg-[#F3F3F4] rounded-lg p-1'>
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg ${
                  activeTab === tab  ? 'bg-white text-[#181818]'
                : ' text-[#52525B]'
                }`}
              >
                {tab}
              </button>
            ))}
            </div>
          </div>
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 text-sm rounded"
            onClick={() => setShowModal(true)}
          >
            Create Automation
          </button>
        </div>

        {/* Automation List */}
        <div className="space-y-3">
          {filteredData.map((item, index) => (
            <AutomationItem key={index} item={item} />
          ))}
        </div>
      </div>
      {/* Modal */}
      {showModal && <CreateAutomationModal onClose={() => setShowModal(false)} />}
    </>
  );
}
