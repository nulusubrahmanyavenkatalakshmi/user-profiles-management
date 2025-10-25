import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';

function UserProfilePage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('basic');

  // Get user data from localStorage
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.id === parseInt(userId));

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold mb-4">User not found</h2>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Back to Users List
        </button>
      </div>
    );
  }

  const tabs = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'education', label: 'Education & skills' },
    { id: 'experience', label: 'Experience' }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow p-8">
        {/* Profile Header */}
        <div className="flex items-center space-x-6 mb-8">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
            <FaUserCircle size={80} className="text-gray-400" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">{user.name}</h1>
            <p className="text-gray-600">{user.email}</p>
            <p className="text-gray-600">{user.contact}</p>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="border-b mb-6">
          <div className="flex space-x-8">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 font-medium ${
                  activeTab === tab.id
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'basic' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Basic Details</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">First name</label>
                <input
                  type="text"
                  value={user.basicInfo.firstName}
                  className="w-full px-3 py-2 border rounded-md bg-gray-50"
                  placeholder="e.g. John"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Last name</label>
                <input
                  type="text"
                  value={user.basicInfo.lastName}
                  className="w-full px-3 py-2 border rounded-md bg-gray-50"
                  placeholder="e.g. Doe"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email ID</label>
                <input
                  type="email"
                  value={user.email}
                  className="w-full px-3 py-2 border rounded-md bg-gray-50"
                  placeholder="e.g. namedoeby@mail.com"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Gender</label>
                <select className="w-full px-3 py-2 border rounded-md bg-gray-50" disabled>
                  <option>Select an option</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Country</label>
                <input
                  type="text"
                  value={user.basicInfo.country}
                  className="w-full px-3 py-2 border rounded-md bg-gray-50"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Phone</label>
                <input
                  type="text"
                  value={user.contact}
                  className="w-full px-3 py-2 border rounded-md bg-gray-50"
                  placeholder="e.g. 9876543210"
                  readOnly
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Address</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-md bg-gray-50"
                  placeholder="Enter here"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Pincode</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-md bg-gray-50"
                  placeholder="Enter here"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Country to identify</label>
                <select className="w-full px-3 py-2 border rounded-md bg-gray-50" disabled>
                  <option>Select an option</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold mb-4">Education Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">School / College</label>
                  <input
                    type="text"
                    value={user.education.school}
                    className="w-full px-3 py-2 border rounded-md bg-gray-50"
                    placeholder="e.g. Lincoln College"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Highest degree or equivalent</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md bg-gray-50"
                    placeholder="e.g. Bachelors in Technology"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Course</label>
                  <input
                    type="text"
                    value={user.education.course}
                    className="w-full px-3 py-2 border rounded-md bg-gray-50"
                    placeholder="e.g. Computer science engineering"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Year of completion</label>
                  <select className="w-full px-3 py-2 border rounded-md bg-gray-50" disabled>
                    <option>YYYY</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-4">Skills & Projects</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Skills</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md bg-gray-50"
                    placeholder="Enter here"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Projects</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md bg-gray-50"
                    placeholder="Enter here"
                    readOnly
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold mb-4">Work Experience</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Domain</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border rounded-md bg-gray-50"
                      placeholder="e.g. Technology"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Sub-domain</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border rounded-md bg-gray-50"
                      placeholder="e.g. MERN Stack"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Experience</label>
                    <select className="w-full px-3 py-2 border rounded-md bg-gray-50" disabled>
                      <option>Select an option</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h2 className="text-lg font-semibold mb-4">LinkedIn</h2>
                <label className="block text-sm text-gray-600 mb-1">Profile URL</label>
                <input
                  type="text"
                  value={user.experience.linkedin}
                  className="w-full px-3 py-2 border rounded-md bg-gray-50"
                  placeholder="linkedin.com/in/johnbean"
                  readOnly
                />
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-4">Resume</h2>
                <div className="flex items-center space-x-3 mt-7">
                  <span className="text-sm">{user.experience.resume || 'No resume uploaded'}</span>
                  {user.experience.resume && (
                    <button className="text-purple-600 text-sm hover:underline">View</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6">
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
        >
          Back to List
        </button>
      </div>
    </div>
  );
}

export default UserProfilePage;
