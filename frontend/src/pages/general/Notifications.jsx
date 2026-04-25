import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../../styles/notifications.css'

const Notifications = () => {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  const mockNotifications = [
    {
      _id: '1',
      title: 'New Follower',
      message: 'Spice Kitchen started following you!',
      read: false,
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      _id: '2',
      title: 'Liked Your Post',
      message: 'Dragon Palace liked your Biryani video',
      read: false,
      createdAt: new Date(Date.now() - 7200000).toISOString()
    },
    {
      _id: '3',
      title: 'New Menu Update',
      message: 'Sakura Sushi added 5 new dishes to their menu',
      read: true,
      createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
      _id: '4',
      title: 'Message from Burger Paradise',
      message: 'You have a new message from Burger Paradise',
      read: true,
      createdAt: new Date(Date.now() - 172800000).toISOString()
    },
    {
      _id: '5',
      title: 'Special Offer',
      message: 'Get 20% off at Little Italy Bistro!',
      read: true,
      createdAt: new Date(Date.now() - 259200000).toISOString()
    }
  ]

  useEffect(() => {
    // Try to fetch from API, fall back to mock data
    axios.get(
      "http://localhost:3000/api/notifications",
      { withCredentials: true }
    )
      .then(response => {
        setNotifications(response.data || mockNotifications)
        setLoading(false)
      })
      .catch(() => {
        // Use mock data as fallback
        setNotifications(mockNotifications)
        setLoading(false)
      })
  }, [])

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(
        `http://localhost:3000/api/notifications/${notificationId}`,
        { read: true },
        { withCredentials: true }
      )
      setNotifications((prev) =>
        prev.map((notif) =>
          notif._id === notificationId ? { ...notif, read: true } : notif
        )
      )
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }

  const deleteNotification = async (notificationId) => {
    try {
      await axios.delete(
        `http://localhost:3000/api/notifications/${notificationId}`,
        { withCredentials: true }
      )
      setNotifications((prev) => prev.filter((notif) => notif._id !== notificationId))
    } catch (error) {
      console.error('Error deleting notification:', error)
    }
  }

  if (loading) return <div className="notifications-container">Loading...</div>

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h1>Notifications</h1>
      </div>

      {notifications.length > 0 ? (
        <div className="notifications-list">
          {notifications.map((notif) => (
            <div
              key={notif._id}
              className={`notification-item ${notif.read ? 'read' : 'unread'}`}
            >
              <div className="notification-content">
                <h3>{notif.title || 'Notification'}</h3>
                <p>{notif.message}</p>
                <small>{new Date(notif.createdAt).toLocaleDateString()}</small>
              </div>
              <div className="notification-actions">
                {!notif.read && (
                  <button
                    className="mark-read-btn"
                    onClick={() => markAsRead(notif._id)}
                    title="Mark as read"
                  >
                    ✓
                  </button>
                )}
                <button
                  className="delete-btn"
                  onClick={() => deleteNotification(notif._id)}
                  title="Delete"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-notifications">No notifications yet</div>
      )}
    </div>
  )
}

export default Notifications
