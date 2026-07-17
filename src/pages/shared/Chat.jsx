import React, { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import { getMessagesApi } from '../../services/allApi'
import { jwtDecode } from 'jwt-decode'

const Chat = ({ bid, onClose }) => {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const messagesEndRef = useRef(null)
  const socketRef = useRef(null)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const token = sessionStorage.getItem('token')
  const decoded = token ? jwtDecode(token) : null
  const currentUserId = decoded?._id
  const isReadOnly = bid?.status === 'rejected'

  useEffect(() => {
    if (!bid) return

    // create socket connection
    socketRef.current = io('https://worksphere-server-06ty.onrender.com')

    // join room after connection
    socketRef.current.on('connect', () => {
      console.log('connected, joining room:', bid._id)
      socketRef.current.emit('join_room', bid._id)
    })

    // listen for messages
    socketRef.current.on('receive_message', (message) => {
      console.log('received message:', message)
      setMessages(prev => [...prev, message])
    })

    // load history
    const fetchMessages = async () => {
      try {
        const res = await getMessagesApi(bid._id)
        console.log('message history:', res.data)
        setMessages(res.data)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    fetchMessages()

    // cleanup on unmount
    return () => {
      socketRef.current.disconnect()
    }
  }, [bid?._id])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!text.trim() || isReadOnly) return

    const role = sessionStorage.getItem('role')
    const receiverId = role === 'client' ? bid.freelancer._id : bid.jobPost?.postedBy

    socketRef.current.emit('send_message', {
      bidId: bid._id,
      senderId: currentUserId,
      receiverId,
      text
    })

    setText('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  if (!bid) return null

  return (
    <div className={`position-fixed bottom-0 end-0 overflow-hidden border bg-white ${isMobile ? 'm-0 rounded-0' : 'm-4 rounded-4 shadow-lg'}`}
      style={{ width: isMobile ? '100vw' : '380px', height: isMobile ? '100vh' : '520px', zIndex: 1050, display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div className="p-3 bg-primary d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center">
          <div className="bg-white rounded-circle d-flex align-items-center justify-content-center me-2"
            style={{ width: '38px', height: '38px' }}>
            <span className="fw-bold text-primary" style={{ fontSize: '14px' }}>
              {bid.freelancer?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h6 className="mb-0 fw-bold text-white">{bid.freelancer?.name}</h6>
            {isReadOnly && <small className="text-white-50">Chat locked — bid rejected</small>}
          </div>
        </div>
        <button className="btn btn-sm text-white" onClick={onClose}>
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-grow-1 p-3 overflow-auto d-flex flex-column gap-2"
        style={{ backgroundColor: '#f8f9fa' }}>
        {loading ? (
          <div className="text-center py-3"><div className="spinner-border spinner-border-sm text-primary" /></div>
        ) : messages.length === 0 ? (
          <p className="text-muted text-center small mt-3">No messages yet. Say hello!</p>
        ) : (
          messages.map((msg, i) => {
            const isMine = msg.senderId?._id === currentUserId || msg.senderId === currentUserId
            return (
              <div key={msg._id || i} className={`d-flex ${isMine ? 'justify-content-end' : 'justify-content-start'}`}>
                <div className={`p-2 px-3 rounded-3 shadow-sm ${isMine ? 'bg-primary text-white' : 'bg-white border'}`}
                  style={{ maxWidth: '75%' }}>
                  <p className="mb-1 small">{msg.text}</p>
                  <small className={`${isMine ? 'text-white-50' : 'text-muted'}`} style={{ fontSize: '0.7rem' }}>
                    {formatTime(msg.createdAt)}
                  </small>
                </div>
              </div>
            )
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-top">
        {isReadOnly ? (
          <p className="text-muted text-center small mb-0">This chat is read-only</p>
        ) : (
          <div className="input-group">
            <input
              type="text"
              className="form-control border-end-0 bg-white"
              placeholder="Type a message..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button className="btn btn-primary px-3" onClick={handleSend}>
              <i className="bi bi-send"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Chat