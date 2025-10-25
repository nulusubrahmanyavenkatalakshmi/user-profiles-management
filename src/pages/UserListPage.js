import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaEye, FaTrash } from 'react-icons/fa';
import AddUserModal from '../components/AddUserModal';

function UserListPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Initial user data
  const initialUsers = [
    { 
      id: 1, 
      name: 'Dave Richards', 
      email: 'dave@mail.com',
      contact: '+91 8332983854',
      basicInfo: {
        firstName: 'Dave',
        lastName: 'Richards',
        gender: 'Male',
        country: 'United States',
        phone: '+91 8332983854',
        address: 'Enter here',
        pincode: '',
        countryToIdentify: ''
      },
      education: {
        school: 'Lincoln College',
        course: 'Computer science engineering',
        year: 'YYYY',
        skills: [],
        projects: []
      },
      experience: {
        workExperience: [],
        linkedin: 'linkedin.com/in/daverichards',
        resume: 'myresume.pdf'
      }
    },
    { 
      id: 2, 
      name: 'Abhishek Hari', 
      email: 'hari@mail.com',
      contact: '+91 9876543210',
      basicInfo: {
        firstName: 'Abhishek',
        lastName: 'Hari',
        gender: 'Male',
        country: 'India',
        phone: '+91 9876543210',
        address: '',
        pincode: '',
        countryToIdentify: ''
      },
      education: {
        school: '',
        course: '',
        year: '',
        skills: [],
        projects: []
      },
      experience: {
        workExperience: [],
        linkedin: '',
        resume: ''
      }
    },
    { 
      id: 3, 
      name: 'Nishta Gupta', 
      email: 'nishta@mail.com',
      contact: '+91 9123456789',
      basicInfo: {
        firstName: 'Nishta',
        lastName: 'Gupta',
        gender: 'Female',
        country: 'India',
        phone: '+91 9123456789',
        address: '',
        pincode: '',
        countryToIdentify: ''
      },
      education: {
        school: '',
        course: '',
        year: '',
        skills: [],
        projects: []
      },
      experience: {
        workExperience: [],
        linkedin: '',
        resume: ''
      }
    }
  ];

  // Load users from localStorage on mount
  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem('users');
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      } else {
        setUsers(initialUsers);
        localStorage.setItem('users', JSON.stringify(initialUsers));
      }
    } catch (error) {
      console.error('Error loading users:', error);
      setUsers(initialUsers);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    if (!loading && users.length > 0) {
      localStorage.setItem('users', JSON.stringify(users));
    }
  }, [users, loading]);

  const handleAddUser = (userData) => {
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      contact: userData.contact,
      basicInfo: {
        firstName: userData.name.split(' '),
        lastName: userData.name.split(' ') || '',
        gender: '',
        country: '',
        phone: userData.contact,
        address: '',
        pincode: '',
        countryToIdentify: ''
      },
      education: {
        school: '',
        course: '',
        year: '',
        skills: [],
        projects: []
      },
      experience: {
        workExperience: [],
        linkedin: '',
        resume: ''
      }
    };
    setUsers([...users, newUser]);
    setIsModalOpen(false);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Users</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 flex items-center"
          >
            + Add user
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Sr. No</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">User name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">E-mail</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4">{user.name}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-3">
                      <Link 
                        to={`/profile/${user.id}`}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <FaEye size={18} />
                      </Link>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-gray-500 hover:text-red-600"
                      >
                        <FaTrash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <AddUserModal
          onAdd={handleAddUser}
          onCancel={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}

export default UserListPage;
