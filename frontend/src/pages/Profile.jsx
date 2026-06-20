import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import useAuth from '../hooks/useAuth'
import { authService } from '../services/authService'

const Profile = () => {
  const { user, updateUser } = useAuth()
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '' })
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [profileLoading, setProfileLoading] = useState(false)
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    document.title = 'My Profile — AIMOR'
  }, [])

  const handleProfileSubmit = async (e) => {
    e.preventDefault()
    setProfileLoading(true)
    try {
      const data = await authService.updateProfile(profileForm)
      updateUser(data.user || data)
      toast.success('Profile updated')
    } catch (_) {
      toast.error('Failed to update profile')
    } finally {
      setProfileLoading(false)
    }
  }

  const handlePasswordSubmit = async (e) => {
    e.preventDefault()
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters')
      return
    }
    setPasswordLoading(true)
    try {
      await authService.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      })
      toast.success('Password changed')
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password')
    } finally {
      setPasswordLoading(false)
    }
  }

  const TABS = ['profile', 'password']

  return (
    <div className="min-h-screen bg-primary pt-20">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-10">
          <p className="section-subtitle">Account</p>
          <h1 className="section-title">My Profile</h1>
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-5 mb-10 pb-10 border-b border-zinc-800">
          <div className="w-16 h-16 bg-zinc-800 border border-zinc-700 flex items-center justify-center text-2xl font-display font-bold text-gold">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-off-white font-medium">{user?.name}</p>
            <p className="text-zinc-500 text-sm">{user?.email}</p>
            <span className="text-[10px] tracking-widest uppercase text-gold border border-gold/40 px-2 py-0.5 mt-1 inline-block">
              {user?.role || 'Customer'}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mb-8 border-b border-zinc-800">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-xs tracking-widest uppercase transition-colors capitalize border-b-2 -mb-px ${
                activeTab === tab
                  ? 'border-gold text-gold'
                  : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab === 'profile' ? 'Edit Profile' : 'Change Password'}
            </button>
          ))}
        </div>

        {activeTab === 'profile' ? (
          <motion.form
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleProfileSubmit}
            className="space-y-5"
          >
            <div>
              <label className="label-field">Full Name</label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm((f) => ({ ...f, name: e.target.value }))}
                required
                className="input-field"
              />
            </div>
            <div>
              <label className="label-field">Email Address</label>
              <input
                type="email"
                value={profileForm.email}
                onChange={(e) => setProfileForm((f) => ({ ...f, email: e.target.value }))}
                required
                className="input-field"
              />
            </div>
            <button
              type="submit"
              disabled={profileLoading}
              className="btn-primary disabled:opacity-60"
            >
              {profileLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </motion.form>
        ) : (
          <motion.form
            key="password"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handlePasswordSubmit}
            className="space-y-5"
          >
            <div>
              <label className="label-field">Current Password</label>
              <input
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm((f) => ({ ...f, currentPassword: e.target.value }))}
                required
                className="input-field"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="label-field">New Password</label>
              <input
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm((f) => ({ ...f, newPassword: e.target.value }))}
                required
                minLength={6}
                className="input-field"
                placeholder="Min. 6 characters"
              />
            </div>
            <div>
              <label className="label-field">Confirm New Password</label>
              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm((f) => ({ ...f, confirmPassword: e.target.value }))}
                required
                className="input-field"
                placeholder="Repeat new password"
              />
            </div>
            <button
              type="submit"
              disabled={passwordLoading}
              className="btn-primary disabled:opacity-60"
            >
              {passwordLoading ? 'Updating...' : 'Update Password'}
            </button>
          </motion.form>
        )}
      </div>
    </div>
  )
}

export default Profile
