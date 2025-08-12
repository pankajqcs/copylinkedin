'use client';

import React, { useEffect, useState } from 'react';
import { FaInstagram, FaLinkedin, FaPinterest, FaFacebook } from 'react-icons/fa';

const iconMap = {
  instagram: <FaInstagram size={20} />,
  linkedin: <FaLinkedin size={20} />,
  pinterest: <FaPinterest size={20} />,
  facebook: <FaFacebook size={20} />
};

const platformLabels = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  pinterest: 'Pinterest',
  facebook: 'Facebook'
};

const allPlatforms = ['instagram', 'linkedin', 'facebook', 'pinterest'];
const SocialProfile = () => {
 const [profiles, setProfiles] = useState([]);
   const [selectedPlatform, setSelectedPlatform] = useState('');
 
   // 🔁 Load from localStorage on mount (simulate backend)
   useEffect(() => {
     const stored = localStorage.getItem('connectedProfiles');
     if (stored) {
       setProfiles(JSON.parse(stored));
     }
   }, []);
 
   // 💾 Save to localStorage on change (simulate backend persistence)
   useEffect(() => {
     localStorage.setItem('connectedProfiles', JSON.stringify(profiles));
   }, [profiles]);
 
   const handleConnect = () => {
     if (!selectedPlatform) return;
 
     const alreadyConnected = profiles.some(
       (profile) => profile.icon === selectedPlatform
     );
     if (alreadyConnected) {
       alert('This platform is already connected.');
       return;
     }
 
     const newProfile = {
       platform: platformLabels[selectedPlatform],
       icon: selectedPlatform,
       account: '_brand_',
       status: 'Connected'
     };
 
     setProfiles([...profiles, newProfile]);
     setSelectedPlatform('');
   };
 
   const handleDisconnect = (icon) => {
     const updatedProfiles = profiles.filter((p) => p.icon !== icon);
     setProfiles(updatedProfiles);
   };
 
   return (
     <div className="p-6 bg-white rounded shadow">
       <h2 className="font-bold text-lg mb-2">Team & Permissions</h2>
       <hr/>
       <h3 className="font-semibold text-md my-3">Social Profile's</h3>
 
       {/* Dropdown + Button */}
         <label>Connect Social Profile</label>
       <div className="flex gap-3 items-center mt-2 mb-6">
         <select
           className="border p-2 rounded-lg  flex-1"
           value={selectedPlatform}
           onChange={(e) => setSelectedPlatform(e.target.value)}
         >
           <option value="">Respond To</option>
           {allPlatforms.map((platform) => (
             <option key={platform} value={platform}>
               {platformLabels[platform]}
             </option>
           ))}
         </select>
         <button
           className={`px-4 py-2 rounded text-white ${
             selectedPlatform
               ? 'bg-blue-500 hover:bg-blue-600'
               : 'bg-gray-300 cursor-not-allowed'
           }`}
           disabled={!selectedPlatform}
           onClick={handleConnect}
         >
           Connect Account
         </button>
       </div>
 
       {/* Table */}
       <div className="w-full border rounded">
         <div className="grid grid-cols-4 gap-2 bg-gray-100 p-3 font-semibold text-sm">
           <span>Platform</span>
           <span>Account</span>
           <span>Status</span>
           <span>Actions</span>
         </div>
         {profiles.length > 0 ? (
           profiles.map((item, index) => (
             <div
               key={index}
               className="grid grid-cols-4 gap-2 items-center p-3 border-t text-sm"
             >
               <div className="flex gap-2 items-center">
                 {iconMap[item.icon]} <span>{item.platform}</span>
               </div>
               <div>{item.account}</div>
               <div>
                 <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs inline-flex items-center">
                   ● {item.status}
                 </span>
               </div>
               <div>
                 <button
                   className="bg-[#F4F4F5] text-[#908C8C] px-3 py-1 rounded-lg hover:bg-red-200"
                   onClick={() => handleDisconnect(item.icon)}
                 >
                   Disconnect
                 </button>
               </div>
             </div>
           ))
         ) : (
           <div className="p-4 text-sm text-gray-500">No profiles connected.</div>
         )}
       </div>
     </div>
   );
}

export default SocialProfile