'use client';
import InfluencerCardComponent from '@/components/InfluencerComponent/InfluencerComponent';
import { useState, useEffect } from 'react';


const tabs = [
  'All',
  'Fashion Influencer',
  'Sports',
  'Gamer',
  'Food & Lifestyle',
  'Art & Design',
];

export default function InfluencerContainer() {
  const [activeTab, setActiveTab] = useState('All');
  const [profiles, setProfiles] = useState([]);
  const [filteredProfiles, setFilteredProfiles] = useState([]);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await fetch('/api/influencer-space');
        const data = await res.json();
        setProfiles(data);
        setFilteredProfiles(data);
      } catch (err) {
        console.error('Error:', err);
      }
    };
    fetchProfiles();
  }, []);

  useEffect(() => {
    if (activeTab === 'All') {
      setFilteredProfiles(profiles);
    } else {
      const filtered = profiles.filter((profile) =>
        profile.tags.includes(activeTab)
      );
      setFilteredProfiles(filtered);
    }
  }, [activeTab, profiles]);

  return (
    <div className="p-4 bg-white mt-10 mx-5">
      <h2 className="text-lg font-semibold mb-2 text-[#000000]">Influencer's Profile</h2>
      <hr className='border-gray-400'/>

      <div className="flex flex-wrap gap-2 my-4 ">
        <div className='border bg-[#F3F3F4] rounded-lg p-1'>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1 rounded-lg  ${
              activeTab === tab
                ? 'bg-white text-[#181818]'
                : ' text-[#52525B]'
            } text-sm`}
          >
            {tab}
          </button>
        ))}
        </div>
        <button className="ml-auto px-4 py-2 bg-[#2196F3] text-white rounded-md text-sm">
          Post New Collab
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProfiles.map((profile, index) => (
          <InfluencerCardComponent key={index} profile={profile} />
        ))}
      </div>
    </div>
  );
}
