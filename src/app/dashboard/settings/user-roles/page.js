'use client';
import { useState } from 'react';

export default function UsersAndRolesPage() {
  const [inviteEmail, setInviteEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [pendingInvites, setPendingInvites] = useState([
    { email: 'loremipsum@gmail.com', role: 'Viewer', status: 'Pending' },
    { email: 'loremipsum22@gmail.com', role: 'Viewer', status: 'Accepted' },
  ]);

  const initialData = [
    { name: 'Lorem Ipsum', role: 'Admin', lastActive: '2 Hours Ago' },
    { name: 'Lorem Ipsum', role: 'Editor', lastActive: '5 Hours Ago' },
    { name: 'Lorem Ipsum', role: 'Publisher', lastActive: '5 Hours Ago' },
    { name: 'Lorem Ipsum', role: 'Viewer', lastActive: '5 Hours Ago' },
  ];
  const [users, setUsers] = useState(initialData);

  const roles = ['Admin', 'Editor', 'Publisher', 'Viewer'];

  const handleRemoveUser = (index) => {
    const updatedUsers = [...users];
    updatedUsers.splice(index, 1);
    setUsers(updatedUsers);
  };

  return (
    <div className="w-full bg-white/60 px-[1rem] py-[1.25rem] rounded-tl-[.2rem]">
      <h2 className="text-xl font-semibold">User and Role's</h2>
      <hr className="mt-2" />

      {/* Invite Section */}
      <div className="my-5">
        <h2 className="text-[18px] font-unbounded mb-2">Invite Member’s</h2>
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
          <input
            type="email"
            placeholder="Email Address"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            className="px-3 py-2 border rounded-lg w-full lg:w-[450px]"
          />

          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="border px-3 py-2 rounded-lg text-sm w-full lg:w-[450px]"
          >
            <option value="">Assign Role</option>
            {roles.map((role, idx) => (
              <option key={idx} value={role}>
                {role}
              </option>
            ))}
          </select>

          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 lg:px-10 py-2 rounded-lg text-sm w-full lg:w-auto">
            Send Invite
          </button>
        </div>
      </div>

      {/* Role & Access Table */}
      <div className="mt-6">
        <h3 className="font-medium text-md mb-2">Role & Access</h3>
        <table className="w-full bg-white rounded shadow text-sm border border-gray-200">
          <thead className="bg-gray-200 text-black">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Last Active</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2 text-[15px]">{user.name}</td>
                <td className="px-4 py-2 text-[15px]">{user.role}</td>
                <td className="px-4 py-2 text-[15px]">{user.lastActive}</td>
                <td className="px-4 py-2 flex flex-col sm:flex-row gap-2">
                  <select className="border px-2 py-1 rounded text-sm">
                    {roles.map((role) => (
                      <option key={role} selected={role === user.role}>
                        {role}
                      </option>
                    ))}
                  </select>
                  <button
                    className="bg-red-100 text-red-500 px-3 py-1 rounded text-[15px]"
                    onClick={() => handleRemoveUser(idx)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pending Invites */}
     {/* Pending Invites */}
<div className="my-5">
  <h3 className="font-medium text-md mb-2">Pending Invites</h3>
  <table className="w-full bg-white rounded shadow text-sm border border-gray-200">
    <thead className="bg-gray-200 text-black">
      <tr>
        <th className="px-4 py-2">Email</th>
        <th className="px-4 py-2">Role</th>
        <th className="px-4 py-2">Status</th>
        <th className="px-4 py-2">Actions</th>
      </tr>
    </thead>
    <tbody>
      {pendingInvites.map((invite, idx) => (
        <tr key={idx} className="border-b hover:bg-gray-50">
          <td className="px-4 py-2 text-[15px] break-words whitespace-normal">
            {invite.email}
          </td>
          <td className="px-4 py-2 text-[15px]">{invite.role}</td>
          <td className="px-4 py-2">
            {invite.status === 'Pending' ? (
              <span className="text-[15px]">Pending</span>
            ) : (
              <span className="text-[15px]">Accepted</span>
            )}
          </td>
          <td className="px-4 py-2 flex flex-col sm:flex-row gap-2">
            {invite.status === 'Pending' ? (
              <>
                <button className="bg-gray-200 text-[15px] px-3 py-1 rounded">
                  Resend
                </button>
                <button className="bg-red-100 text-red-500 px-3 py-1 text-[15px] rounded">
                  Cancel
                </button>
              </>
            ) : (
              <span className="text-green-600 text-sm font-medium px-3 py-1 rounded bg-[#D1FAE5]">
                Accepted
              </span>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

    </div>
  );
}
