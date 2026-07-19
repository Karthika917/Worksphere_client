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

    // socketRef.current = io('http://localhost:3001')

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
    <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 1050, padding: isMobile ? '0' : '2rem' }}>
      
      {/* Main Modal Container */}
      <div className={`bg-white overflow-hidden d-flex flex-row ${isMobile ? 'w-100 h-100 rounded-0' : 'rounded-4 shadow-lg'}`}
        style={{ width: isMobile ? '100%' : '1000px', height: isMobile ? '100%' : '85vh', maxWidth: '100%' }}>

        {/* Sidebar (Hidden on mobile) */}
        {!isMobile && (
          <div className="d-flex flex-column border-end" style={{ width: '320px', backgroundColor: '#f0f2f5' }}>
            <div className="p-3 d-flex align-items-center bg-white border-bottom" style={{ height: '70px' }}>
              <h5 className="mb-0 fw-bold">Messages</h5>
            </div>
            {/* Search Mockup */}
            <div className="p-2 bg-white border-bottom">
              <input type="text" className="form-control rounded-pill bg-light border-0 px-3" placeholder="Search or start new chat" style={{ boxShadow: 'none' }} />
            </div>
            {/* Conversation List Mockup */}
            <div className="flex-grow-1 overflow-auto bg-white">
              <div className="d-flex align-items-center p-3 border-bottom" style={{ backgroundColor: '#f0f2f5', cursor: 'pointer' }}>
                <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold me-3"
                  style={{ width: '48px', height: '48px', backgroundColor: '#4F46E5', fontSize: '18px' }}>
                  {bid.freelancer?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex-grow-1 overflow-hidden">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0 fw-bold text-truncate">{bid.freelancer?.name || 'User'}</h6>
                    <small className="text-muted">Now</small>
                  </div>
                  <small className="text-muted text-truncate d-block">Active conversation</small>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Chat Area */}
        <div className="d-flex flex-column flex-grow-1 position-relative" style={{ minWidth: '0' }}>
          
          {/* Chat Header */}
          <div className="p-3 d-flex align-items-center justify-content-between border-bottom" style={{ height: '70px', backgroundColor: '#f0f2f5' }}>
            <div className="d-flex align-items-center">
              {isMobile && (
                <button className="btn btn-link text-dark p-0 me-3" onClick={onClose}>
                  <i className="bi bi-arrow-left fs-4"></i>
                </button>
              )}
              <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold me-3 position-relative"
                style={{ width: '40px', height: '40px', backgroundColor: '#4F46E5' }}>
                {bid.freelancer?.name?.charAt(0).toUpperCase() || 'U'}
                <span className="position-absolute bottom-0 end-0 bg-success border border-white rounded-circle" style={{ width: '12px', height: '12px' }}></span>
              </div>
              <div>
                <h6 className="mb-0 fw-bold">{bid.freelancer?.name || 'User'}</h6>
                {isReadOnly ? (
                  <small className="text-danger">Chat locked — bid rejected</small>
                ) : (
                  <small className="text-muted">Online</small>
                )}
              </div>
            </div>
            {!isMobile && (
              <button className="btn btn-link text-muted fs-5 p-0" onClick={onClose}>
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>

          {/* Messages Area */}
          <div className="flex-grow-1 p-3 overflow-auto d-flex flex-column gap-2"
            style={{ backgroundColor: '#efeae2' }}>
            {loading ? (
              <div className="text-center py-3"><div className="spinner-border spinner-border-sm" style={{ color: '#4F46E5' }} /></div>
            ) : messages.length === 0 ? (
              <div className="text-center mt-3">
                <span className="badge rounded-pill text-dark px-3 py-2 shadow-sm" style={{ backgroundColor: '#ffeebb' }}>
                  No messages yet. Say hello!
                </span>
              </div>
            ) : (
              messages.map((msg, i) => {
                const isMine = msg.senderId?._id === currentUserId || msg.senderId === currentUserId
                return (
                  <div key={msg._id || i} className={`d-flex ${isMine ? 'justify-content-end' : 'justify-content-start'}`}>
                    <div className={`p-2 px-3 shadow-sm position-relative ${isMine ? 'text-white' : 'bg-white text-dark'}`}
                      style={{ 
                        maxWidth: '85%', 
                        backgroundColor: isMine ? '#4F46E5' : '#ffffff',
                        borderRadius: isMine ? '12px 12px 0px 12px' : '12px 12px 12px 0px',
                      }}>
                      <p className="mb-1" style={{ fontSize: '15px' }}>{msg.text}</p>
                      <div className={`d-flex align-items-center justify-content-end gap-1 ${isMine ? 'text-white-50' : 'text-muted'}`} style={{ fontSize: '0.7rem', marginTop: '-2px' }}>
                        <span>{formatTime(msg.createdAt)}</span>
                        {isMine && <i className="bi bi-check-all text-info" style={{ fontSize: '1.1rem', margin: '-4px 0' }}></i>}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-top" style={{ backgroundColor: '#f0f2f5' }}>
            {isReadOnly ? (
              <p className="text-muted text-center small mb-0">This chat is read-only</p>
            ) : (
              <div className="d-flex gap-2 align-items-center">
                <button className="btn btn-link text-muted p-0 px-1 fs-5 d-none d-sm-block">
                  <i className="bi bi-emoji-smile"></i>
                </button>
                <button className="btn btn-link text-muted p-0 px-1 fs-5 d-none d-sm-block me-1">
                  <i className="bi bi-paperclip"></i>
                </button>
                <div className="flex-grow-1 bg-light rounded-pill px-3 py-1 d-flex align-items-center border">
                  <input
                    type="text"
                    className="form-control border-0 bg-transparent p-1 shadow-none"
                    placeholder="Type a message..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                </div>
                <button 
                  className="btn rounded-circle d-flex align-items-center justify-content-center text-white" 
                  onClick={handleSend}
                  style={{ width: '42px', height: '42px', backgroundColor: '#4F46E5', flexShrink: 0 }}
                >
                  <i className="bi bi-send-fill" style={{ marginLeft: '-2px' }}></i>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Chat