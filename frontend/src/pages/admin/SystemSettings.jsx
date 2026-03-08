import React, { useState } from 'react';
import { Save, Bell, Mail, Database, Shield, Globe, Server, RefreshCcw, ShieldCheck } from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    // General Settings
    siteName: 'EduWine Academic Cellar',
    siteDescription: 'The premier destination for aged academic knowledge and clinical opportunities.',
    contactEmail: 'registrar@edu-wine.com',
    supportEmail: 'cellarmaster@edu-wine.com',

    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,

    // Security Settings
    twoFactorAuth: false,
    sessionTimeout: '30',
    passwordExpiry: '90',

    // System Settings
    maintenanceMode: false,
    debugMode: false,
    autoBackup: true,
    backupFrequency: 'daily',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Institutional Settings Archived:', settings);
    alert('System configuration refined and sealed.');
  };

  const handleReset = () => {
    if (window.confirm("Restore factory institutional defaults? This will overwrite current refinements.")) {
        setSettings({
            siteName: 'EduWine Academic Cellar',
            siteDescription: 'The premier destination for aged academic knowledge and clinical opportunities.',
            contactEmail: 'registrar@edu-wine.com',
            supportEmail: 'cellarmaster@edu-wine.com',
            emailNotifications: true,
            smsNotifications: false,
            pushNotifications: true,
            twoFactorAuth: false,
            sessionTimeout: '30',
            passwordExpiry: '90',
            maintenanceMode: false,
            debugMode: false,
            autoBackup: true,
            backupFrequency: 'daily',
        });
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 pt-20 md:pt-8 px-4 sm:px-8">
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">System Configuration</h1>
            <p className="text-gray-500 mt-2 font-sans italic">
              "Fine-tuning the platform integrity and administrative preferences."
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-red-50 shadow-sm font-sans text-[10px] font-black text-[#722F37] uppercase tracking-widest">
             <ShieldCheck size={16} className="text-amber-500" /> Chancellor Access Only
          </div>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl pb-20">
          
          {/* General Section */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-red-50">
            <h2 className="text-xl font-bold text-[#4A0E0E] mb-8 flex items-center gap-3">
              <Globe className="w-6 h-6 text-[#722F37]" />
              Institutional Identity
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Platform Name</label>
                <input type="text" name="siteName" value={settings.siteName} onChange={handleChange} className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none font-bold" />
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Registrar Email</label>
                <input type="email" name="contactEmail" value={settings.contactEmail} onChange={handleChange} className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Platform Description</label>
                <textarea name="siteDescription" value={settings.siteDescription} onChange={handleChange} rows={3} className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none italic text-gray-600" />
              </div>
            </div>
          </div>

          {/* Security & System Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Notification Logic */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-red-50">
              <h2 className="text-xl font-bold text-[#4A0E0E] mb-8 flex items-center gap-3">
                <Bell className="w-6 h-6 text-[#722F37]" />
                Communication Channels
              </h2>

              <div className="space-y-4 font-sans">
                {[
                  { id: 'emailNotifications', label: 'Email Dispatches', desc: 'Registry alerts via SMTP', icon: Mail },
                  { id: 'smsNotifications', label: 'Mobile Dispatches', desc: 'Critical alerts via SMS gateway', icon: Bell },
                  { id: 'pushNotifications', label: 'Vault Push', desc: 'Direct browser notifications', icon: Server }
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-transparent hover:border-red-50 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-white rounded-lg shadow-sm text-[#722F37]"><item.icon size={18} /></div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{item.label}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{item.desc}</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" name={item.id} checked={settings[item.id]} onChange={handleChange} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#722F37]"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Settings */}
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-red-50">
              <h2 className="text-xl font-bold text-[#4A0E0E] mb-8 flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#722F37]" />
                Access Protocol
              </h2>

              <div className="space-y-6 font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Session Decay (Min)</label>
                    <input type="number" name="sessionTimeout" value={settings.sessionTimeout} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-1 focus:ring-[#722F37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase mb-2">Key Rotation (Days)</label>
                    <input type="number" name="passwordExpiry" value={settings.passwordExpiry} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-1 focus:ring-[#722F37] outline-none" />
                  </div>
                </div>

                <div className="p-4 bg-[#4A0E0E] rounded-2xl text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold">Two-Factor Authentication</p>
                      <p className="text-[10px] text-amber-100/60 uppercase font-black">Mandatory for all Chancellors</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" name="twoFactorAuth" checked={settings.twoFactorAuth} onChange={handleChange} className="sr-only peer" />
                      <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-400"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Backup Section */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-red-50">
            <h2 className="text-xl font-bold text-[#4A0E0E] mb-8 flex items-center gap-3">
              <Database className="w-6 h-6 text-[#722F37]" />
              Data Preservation
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center font-sans">
              <div className="flex items-center justify-between p-6 bg-red-50/50 rounded-2xl border border-red-100">
                <div className="flex items-center gap-4">
                  <RefreshCcw className="text-[#722F37]" />
                  <div>
                    <p className="text-sm font-bold text-[#4A0E0E]">Automated Vault Backup</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Database preservation active</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" name="autoBackup" checked={settings.autoBackup} onChange={handleChange} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#722F37]"></div>
                </label>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Archive Frequency</label>
                <select name="backupFrequency" value={settings.backupFrequency} onChange={handleChange} className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl text-[#722F37] font-bold text-sm outline-none cursor-pointer">
                  <option value="hourly">Every Hour</option>
                  <option value="daily">Daily Decant</option>
                  <option value="weekly">Weekly Reserve</option>
                  <option value="monthly">Monthly Vintage</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-4 font-sans">
            <button type="button" onClick={handleReset} className="px-10 py-4 font-bold text-gray-400 text-xs uppercase tracking-widest hover:text-[#722F37] transition-all">Restore Vault Defaults</button>
            <button type="submit" className="bg-[#722F37] text-white px-12 py-4 rounded-full font-bold shadow-xl hover:bg-[#4A0E0E] transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest">
              <Save size={18} className="text-amber-400" />
              Seal Configuration
            </button>
          </div>

        </form>
      </main>
    </div>
  );
};

export default SystemSettings;