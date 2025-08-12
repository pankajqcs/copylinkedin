import Image from 'next/image';
import { FaInstagram, FaYoutube } from 'react-icons/fa';

export default function InfluencerCardComponent({ profile }) {
  return (
    <div className="bg-white shadow-sm rounded-md border p-4 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200" />
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="text-sm text-gray-500 flex gap-2 items-center"><span>
            <Image src="/images/influencer-space/location.png" width={16} height={16} alt='location'/>
            </span> {profile.location}</p>
        </div>
      </div>

      <div className="flex gap-2 text-xs flex-wrap ">
        {profile.tags.map((tag, idx) => (
          <span
            key={idx}
            className="bg-[#F4F4F5] p-2 rounded-md text-[#52525B]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2 text-sm border p-2 rounded-lg">
        <Image src="/images/influencer-space/icons_instagram.svg" width={25} height={25} alt={profile.instagram} />
        <span>{profile.instagram}</span>
      </div>

      <div className="flex items-center gap-2 text-sm border p-2 rounded-lg">
        <Image src="/images/influencer-space/icons_youtube.svg" width={25} height={25} alt={profile.instagram} />
        <span>{profile.youtube}</span>
      </div>

      <div className="flex justify-between mt-1 gap-2">
        <button className="border px-3 py-1 rounded-md text-sm text-gray-700">
          View profile
        </button>
        <button className="bg-[#2196F3] px-3 py-1 rounded-md text-sm text-white">
          Invite for Collab
        </button>
      </div>
    </div>
  );
}
