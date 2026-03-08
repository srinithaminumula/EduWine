import { useState, useEffect } from 'react';
import {
  Users,
  Edit2,
  Trash2,
  UserPlus,
  X,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
  Search,
  Filter,
  UserCheck
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [notification, setNotification] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student',
    status: 'Active',
  });

  // 🏛️ Fetch real scholars from the PostgreSQL registry
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3000/api/admin/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      // Map backend fields (full_name) to frontend state (name)
      const mappedUsers = data.map(u => ({
        id: u.id,
        name: u.full_name,
        email: u.email,
        role: u.role,
        status: 'Active', // Default status as current schema uses roles
        joined: new Date(u.created_at).toISOString().split('T')[0]
      }));
      setUsers(mappedUsers);
    } catch (error) {
      console.error('Registry Fetch Error:', error);
      showNotification("Failed to connect to the institutional registry.", "error");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddUser = () => {
    setFormData({ name: '', email: '', role: 'student', status: 'Active' });
    setShowAddModal(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setFormData({ name: user.name, email: user.email, role: user.role, status: user.status });
    setShowEditModal(true);
  };

  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🏛️ Add User via Backend Registry
  const handleSubmitAdd = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: formData.name,
          email: formData.email,
          password: 'TemporaryPassword123!', // Admin created users need a default pass
          role: formData.role
        })
      });

      if (response.ok) {
        fetchUsers();
        setShowAddModal(false);
        showNotification(`Scholar ${formData.name} added to the registry.`);
      }
    } catch (error) {
      showNotification("Error during registry insertion.", "error");
    }
  };

  // 🏛️ Update User via Backend Registry
  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/admin/users/${selectedUser.id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          full_name: formData.name,
          role: formData.role
        })
      });

      if (response.ok) {
        fetchUsers();
        setShowEditModal(false);
        showNotification(`Records for ${formData.name} updated.`);
      }
    } catch (error) {
      showNotification("Error refining user records.", "error");
    }
  };

  // 🏛️ Delete User via Backend Registry
  const confirmDelete = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/admin/users/${selectedUser.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        setUsers((prev) => prev.filter((u) => u.id !== selectedUser.id));
        setShowDeleteModal(false);
        showNotification(`User ${selectedUser.name} removed from registry.`, 'info');
      }
    } catch (error) {
      showNotification("Error during termination process.", "error");
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const RolePill = ({ role }) => (
    <span className="px-3 py-1 bg-red-50 text-[#722F37] border border-red-100 rounded-full text-[10px] font-black uppercase tracking-widest">
      {role}
    </span>
  );

  const StatusPill = ({ status }) => (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
      status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-50 text-gray-400 border-gray-100'
    }`}>
      {status}
    </span>
  );

  return (
    <div className="min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <div className="ml-0 md:ml-64 min-h-screen p-4 sm:p-8 pt-20 md:pt-8">
        {/* Header */}
        <div className="mb-10 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">
              Users Registry
            </h1>
            <p className="text-gray-500 mt-2 font-sans italic">
              "Governing the academic community and institutional permissions."
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative font-sans">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search scholars..." 
                className="pl-12 pr-4 py-3 bg-white border border-red-50 rounded-2xl text-sm focus:ring-2 focus:ring-[#722F37] outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              onClick={handleAddUser}
              className="bg-[#722F37] text-white px-8 py-3 rounded-full hover:bg-[#4A0E0E] font-bold font-sans text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-all"
            >
              <UserPlus size={18} className="text-amber-400" />
              Add User
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 font-sans">
          {[
            { label: 'Total Registry', val: users.length, color: 'text-[#4A0E0E]' },
            { label: 'Scholars', val: users.filter(u => u.role === 'student').length, color: 'text-blue-600' },
            { label: 'Tutors', val: users.filter(u => u.role === 'tutor').length, color: 'text-amber-600' },
            { label: 'Employers', val: users.filter(u => u.role === 'employer').length, color: 'text-emerald-600' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50">
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</div>
              <div className={`text-3xl font-black ${stat.color}`}>{stat.val}</div>
            </div>
          ))}
        </div>

        {/* User List Container */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-red-50 overflow-hidden font-sans">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">User Entity</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Institutional Role</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Registry Date</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-red-50/20 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-xl flex items-center justify-center text-amber-400 font-bold shadow-sm">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 group-hover:text-[#722F37] transition-colors">{user.name}</div>
                          <div className="text-xs text-gray-400 italic">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5"><RolePill role={user.role} /></td>
                    <td className="px-8 py-5"><StatusPill status={user.status} /></td>
                    <td className="px-8 py-5 text-sm font-bold text-gray-400">{user.joined}</td>
                    <td className="px-8 py-5 text-right space-x-2">
                      <button onClick={() => handleEditUser(user)} className="p-2 text-gray-300 hover:text-[#722F37] hover:bg-white rounded-lg transition-all"><Edit2 size={18} /></button>
                      <button onClick={() => handleDeleteUser(user)} className="p-2 text-gray-300 hover:text-red-600 hover:bg-white rounded-lg transition-all"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A0E0E]/60 backdrop-blur-sm font-sans">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden shadow-2xl border border-red-50">
            <form onSubmit={showAddModal ? handleSubmitAdd : handleSubmitEdit}>
              <div className="p-8 pb-4">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">
                    {showAddModal ? 'Register New Entity' : 'Refine User Records'}
                  </h3>
                  <button type="button" onClick={() => {setShowAddModal(false); setShowEditModal(false)}} className="text-gray-300 hover:text-[#722F37]"><X size={24}/></button>
                </div>
                <div className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Legal Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleFormChange} required className="w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Registry Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleFormChange} required disabled={showEditModal} className={`w-full px-5 py-3 bg-gray-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none ${showEditModal ? 'opacity-50 cursor-not-allowed' : ''}`} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Institutional Role</label>
                      <select name="role" value={formData.role} onChange={handleFormChange} className="w-full px-5 py-3 bg-red-50 text-[#722F37] font-bold rounded-2xl outline-none">
                        <option value="student">Student</option>
                        <option value="tutor">Tutor</option>
                        <option value="employer">Employer</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-8 pt-4 flex gap-3">
                <button type="button" onClick={() => {setShowAddModal(false); setShowEditModal(false)}} className="flex-1 py-4 font-bold text-gray-400 uppercase tracking-widest text-xs">Cancel</button>
                <button type="submit" className="flex-1 py-4 bg-[#722F37] text-white rounded-full font-bold uppercase tracking-widest text-xs shadow-lg hover:bg-[#4A0E0E] transition-all">
                  {showAddModal ? 'Confirm Registry' : 'Save Refinements'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A0E0E]/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-2xl">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={40} className="text-red-600" />
            </div>
            <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif mb-4">Terminate Record?</h3>
            <p className="text-gray-500 font-sans text-sm italic mb-8">This will permanently decant all records for <span className="font-black text-[#722F37]">{selectedUser?.name}</span>. This action is irreversible.</p>
            <div className="flex gap-4">
               <button onClick={() => setShowDeleteModal(false)} className="flex-1 py-3 font-bold text-gray-400 text-xs uppercase tracking-widest">Abort</button>
               <button onClick={confirmDelete} className="flex-1 py-3 bg-red-600 text-white rounded-full font-bold text-xs uppercase tracking-widest shadow-lg">Confirm</button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right font-sans">
          <div className={`flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border ${
            notification.type === 'success' ? 'bg-[#4A0E0E] text-white border-amber-400/30' : 'bg-blue-600 text-white border-blue-400'
          }`}>
            <CheckCircle size={20} className="text-amber-400" />
            <span className="font-bold text-sm tracking-wide">{notification.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersManagement;