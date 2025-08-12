'use client';
import { FaLinkedin, FaFacebookF, FaPinterestP } from 'react-icons/fa';
import { IoIosClose } from 'react-icons/io';

const platforms = [
  { icon: <FaLinkedin />, name: 'LinkedIn' },
  { icon: <FaFacebookF />, name: 'Facebook' },
  { icon: <FaPinterestP />, name: 'Pinterest' },
];

const tags = [
  'Price', 'Hello', 'Know More', 'Knowledge', 'pp', 'Link', 'Sale', 'Prompt',
  'Figma', 'Plugins', 'Location', 'where is your Shop', 'Details'
];

const CreateAutomationModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white w-full max-w-3xl rounded-xl p-6 shadow-lg mt-20 md:mt-2 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="float-end text-gray-500 hover:text-black text-xl"  
        >
          <IoIosClose size={28} />
        </button>

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Create Automation</h2>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1.5 rounded text-sm">
            Save Automation
          </button>
        </div>
        

        {/* Select Social */}
        <div className="mb-4">
          <h4 className="text-sm font-medium mb-2">Select Social</h4>
          <div className="flex gap-3">
            {platforms.map((p, idx) => (
              <button key={idx} className="p-2 border rounded-full text-xl hover:bg-blue-50">
                {p.icon}
              </button>
            ))}
            <select className="ml-auto px-3 py-1 border text-sm rounded">
              <option>Select Account</option>
            </select>
          </div>
        </div>

        {/* Trigger Words */}
        <div className="mb-4">
          <h4 className="text-sm font-medium mb-2">Trigger Words</h4>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 bg-gray-100 text-sm rounded-full">{tag}</span>
            ))}
          </div>
        </div>

        {/* Add Trigger Words */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Add Custom Trigger (optional)"
            className="w-full border rounded px-3 py-2 text-sm"
          />
          <button className="mt-2 bg-gray-200 hover:bg-gray-300 px-3 py-1 text-sm rounded">Add</button>
        </div>

        {/* Response Message */}
        <div className="mb-4">
          <h4 className="text-sm font-medium mb-2">Response Message</h4>
          <textarea
            rows={4}
            className="w-full border rounded px-3 py-2 text-sm"
            placeholder="Enter response here..."
          />
        </div>

        {/* AI Toggle */}
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm">Use AI to Generate personalized reply</label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-500 transition-all duration-300"></div>
            <div className="absolute left-1 top-[5px] w-4 h-4 bg-white border rounded-full transition-all duration-300 peer-checked:translate-x-5"></div>
          </label>
        </div>

        {/* Respond To */}
        <select className="w-full border text-sm px-3 py-2 rounded">
          <option>Respond To</option>
        </select>
      </div>
    </div>
  );
};

export default CreateAutomationModal;
