import React, { useState, useEffect } from 'react';

import { motion } from 'framer-motion';
import './App.css';
import { db } from './firebase';

import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';



function App() {
  const [messages, setMessages] = useState([
    { text: 'Hi love 💕', type: 'received' },
    { text: 'I miss you!', type: 'sent' },
  ]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'messages'), orderBy('timestamp'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedMessages = snapshot.docs.map(doc => doc.data());
      setMessages(loadedMessages);
    });

    return () => unsubscribe(); // cleanup listener
  }, []);

  const sendMessage = async () => {
    if (input.trim()) {
      const newMessage = {
        text: input,
        type: 'sent',
        timestamp: serverTimestamp(),
        status: 'sent', // 💬 NEW: message status
        sender: 'Gudu', // 💌 NEW: your name
        avatar: 'https://i.pravatar.cc/40?u=asus' // 🖼️ optional avatar
      };

      try {
        await addDoc(collection(db, 'messages'), newMessage);
        setInput('');
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  };



  return (
    <div className="container">
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        💌 HeartTalk
      </motion.header>

      <div className="chat-box">
        {messages.map((msg, index) => {
          const time = msg.timestamp?.toDate?.().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <motion.div
              key={index}
              className={`message ${msg.type}`}
              initial={{ x: msg.type === 'sent' ? 100 : -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div>{msg.text}</div>
              <div className="meta">
                {/* {time && <span className="timestamp">{time}</span>} */}
                {msg.status && msg.type === 'sent' && (
                  <span className={`status ${msg.status}`}>
                    {msg.status === 'sent' && '✓'}
                    {msg.status === 'delivered' && '✓✓'}
                    {msg.status === 'seen' && '✓✓'}
                  </span>
                )}
              </div>

              {time && <div className="timestamp">{time}</div>}
            </motion.div>
          );
        })}

      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
        <button>🎙️</button>
      </div>
    </div>
  );
}

export default App;
