import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../../styles/messages.css'

const Messages = () => {
  const [conversations, setConversations] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [messageInput, setMessageInput] = useState('')
  const [loading, setLoading] = useState(true)

  const mockConversations = [
    {
      _id: 'conv1',
      name: 'Spice Kitchen',
      avatar: 'https://via.placeholder.com/50x50?text=Spice',
      lastMessage: 'Thanks for the feedback on your video! 🙌'
    },
    {
      _id: 'conv2',
      name: 'Dragon Palace',
      avatar: 'https://via.placeholder.com/50x50?text=Dragon',
      lastMessage: 'Check out our new fried rice dish!'
    },
    {
      _id: 'conv3',
      name: 'Sakura Sushi',
      avatar: 'https://via.placeholder.com/50x50?text=Sakura',
      lastMessage: 'Would love to collaborate with you'
    },
    {
      _id: 'conv4',
      name: 'El Sabor',
      avatar: 'https://via.placeholder.com/50x50?text=ElSabor',
      lastMessage: 'Come visit us soon!'
    }
  ]

  const mockMessages = {
    conv1: [
      { _id: '1', sender: 'user', text: 'Hey! Love your biryani videos', timestamp: new Date(Date.now() - 3600000).toISOString() },
      { _id: '2', sender: 'other', text: 'Thank you so much! We appreciate your support', timestamp: new Date(Date.now() - 3500000).toISOString() },
      { _id: '3', sender: 'user', text: 'Can I visit your restaurant soon?', timestamp: new Date(Date.now() - 3400000).toISOString() },
      { _id: '4', sender: 'other', text: 'Thanks for the feedback on your video! 🙌', timestamp: new Date(Date.now() - 3300000).toISOString() }
    ],
    conv2: [
      { _id: '1', sender: 'other', text: 'Hi there! Check out our new fried rice dish!', timestamp: new Date(Date.now() - 7200000).toISOString() },
      { _id: '2', sender: 'user', text: 'Looks amazing! Will definitely try it', timestamp: new Date(Date.now() - 7100000).toISOString() }
    ],
    conv3: [
      { _id: '1', sender: 'other', text: 'Would love to collaborate with you', timestamp: new Date(Date.now() - 86400000).toISOString() },
      { _id: '2', sender: 'user', text: 'That sounds great! Tell me more', timestamp: new Date(Date.now() - 86300000).toISOString() }
    ],
    conv4: [
      { _id: '1', sender: 'other', text: 'Come visit us soon!', timestamp: new Date(Date.now() - 172800000).toISOString() }
    ]
  }

  useEffect(() => {
    // Try to fetch from API, fall back to mock data
    axios.get(
      "http://localhost:3000/api/messages/conversations",
      { withCredentials: true }
    )
      .then(response => {
        setConversations(response.data || mockConversations)
        setLoading(false)
      })
      .catch(() => {
        // Use mock data as fallback
        setConversations(mockConversations)
        setLoading(false)
      })
  }, [])

  const fetchMessages = async (conversationId) => {
    try {
      const response = await axios.get(
        `http://localhost:3000/api/messages/${conversationId}`,
        { withCredentials: true }
      )
      setMessages(response.data || mockMessages[conversationId] || [])
    } catch (error) {
      console.error('Error fetching messages:', error)
      // Use mock data as fallback
      setMessages(mockMessages[conversationId] || [])
    }
  }

  const handleSelectChat = (conversation) => {
    setSelectedChat(conversation)
    fetchMessages(conversation._id)
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!messageInput.trim() || !selectedChat) return

    try {
      await axios.post(
        `http://localhost:3000/api/messages/${selectedChat._id}`,
        { text: messageInput },
        { withCredentials: true }
      )
      setMessageInput('')
      fetchMessages(selectedChat._id)
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  if (loading) return <div className="messages-container">Loading...</div>

  return (
    <div className="messages-container">
      <div className="messages-wrapper">
        <div className="conversations-panel">
          <div className="conversations-header">
            <h1>Messages</h1>
          </div>
          <div className="conversations-list">
            {conversations.length > 0 ? (
              conversations.map((conversation) => (
                <div
                  key={conversation._id}
                  className={`conversation-item ${selectedChat?._id === conversation._id ? 'active' : ''}`}
                  onClick={() => handleSelectChat(conversation)}
                >
                  <div className="conversation-avatar">
                    <img src={conversation.avatar || 'placeholder.png'} alt={conversation.name} />
                  </div>
                  <div className="conversation-info">
                    <p className="conversation-name">{conversation.name}</p>
                    <p className="conversation-preview">{conversation.lastMessage}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-conversations">No conversations yet</div>
            )}
          </div>
        </div>

        <div className="chat-panel">
          {selectedChat ? (
            <>
              <div className="chat-header">
                <h2>{selectedChat.name}</h2>
              </div>
              <div className="messages-list">
                {messages.map((msg) => (
                  <div key={msg._id} className={`message ${msg.sender === 'user' ? 'sent' : 'received'}`}>
                    <p>{msg.text}</p>
                    <small>{new Date(msg.timestamp).toLocaleTimeString()}</small>
                  </div>
                ))}
              </div>
              <form className="message-input-form" onSubmit={handleSendMessage}>
                <input
                  type="text"
                  className="message-input"
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                />
                <button type="submit" className="send-btn">Send</button>
              </form>
            </>
          ) : (
            <div className="no-chat-selected">Select a conversation to start messaging</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Messages
