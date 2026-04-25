import React, { useState, useEffect } from 'react'
import axios from 'axios'
import '../../styles/settings.css'

const Settings = () => {
  const [userSettings, setUserSettings] = useState({
    email: 'user@cravereels.com',
    notifications: true,
    emailNotifications: false,
    darkMode: false,
    language: 'en'
  })
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/settings",
        { withCredentials: true }
      )
      setUserSettings(response.data || {
        email: 'user@cravereels.com',
        notifications: true,
        emailNotifications: false,
        darkMode: false,
        language: 'en'
      })
      setLoading(false)
    } catch (error) {
      console.error('Error fetching settings:', error)
      // Default values already set
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setUserSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    setSaved(false)
  }

  const handleSaveSettings = async () => {
    try {
      await axios.put(
        "http://localhost:3000/api/settings",
        userSettings,
        { withCredentials: true }
      )
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Error saving settings:', error)
    }
  }

  if (loading) return <div className="settings-container">Loading...</div>

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your CraveReels preferences</p>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h2>Account</h2>
          <div className="setting-item">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={userSettings.email || ''}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="settings-section">
          <h2>Notifications</h2>
          <div className="setting-item checkbox">
            <label htmlFor="notifications">
              <input
                type="checkbox"
                name="notifications"
                id="notifications"
                checked={userSettings.notifications || false}
                onChange={handleChange}
              />
              <span>Push Notifications</span>
            </label>
          </div>
          <div className="setting-item checkbox">
            <label htmlFor="emailNotifications">
              <input
                type="checkbox"
                name="emailNotifications"
                id="emailNotifications"
                checked={userSettings.emailNotifications || false}
                onChange={handleChange}
              />
              <span>Email Notifications</span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h2>Display</h2>
          <div className="setting-item checkbox">
            <label htmlFor="darkMode">
              <input
                type="checkbox"
                name="darkMode"
                id="darkMode"
                checked={userSettings.darkMode || false}
                onChange={handleChange}
              />
              <span>Dark Mode</span>
            </label>
          </div>
          <div className="setting-item">
            <label htmlFor="language">Language</label>
            <select
              name="language"
              id="language"
              value={userSettings.language || 'en'}
              onChange={handleChange}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>Danger Zone</h2>
          <button className="delete-account-btn">Delete Account</button>
        </div>

        {saved && <div className="save-success">Settings saved successfully!</div>}
        <button className="save-btn" onClick={handleSaveSettings}>Save Settings</button>
      </div>
    </div>
  )
}

export default Settings
