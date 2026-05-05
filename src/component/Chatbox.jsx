"use client";

import { useState } from "react";
import "../styles/chatbox.css";

export default function ChatBox() {
  const [open, setOpen] = useState(false);
  const [messageScreen, setMessageScreen] = useState(false);

  return (
    <>
      {!open && (
        <div className="chat-widget">
          <button className="chat-close">×</button>

          <button className="chat-bubble" onClick={() => setOpen(true)}>
            <span>LET'S CHAT</span>
            <div className="dots">
              <b></b>
              <b></b>
              <b></b>
            </div>
          </button>

          <div className="online-box">Online</div>
          <div className="notification">1</div>
        </div>
      )}

      {open && (
        <div className="chatbox">
          <div className="chat-header">
            {messageScreen && (
              <button
                className="back-btn"
                onClick={() => setMessageScreen(false)}
              >
                ‹
              </button>
            )}

            {!messageScreen ? (
              <img src="/images/logo.png" alt="Logo" className="chat-logo" />
            ) : (
              <h3>Messages</h3>
            )}

            <button className="close-btn" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>

          {!messageScreen ? (
            <div className="chat-content">
              <h1>Hi there 👋</h1>

              <p>
                Need help? Speak to one of our agents who will gladly answer
                your questions.
              </p>

              <div className="faq-card">
                <img src="/images/logo.png" alt="PropEA" className="big-logo" />

                <h3>PropEA Extended FAQs</h3>
                <p>
                  An extensive list of the most frequently asked questions with
                  detailed answers.
                </p>
              </div>

              <div className="help-card">
                <h3>Help Center</h3>
                <input type="text" placeholder="Search for answers" />
              </div>

              <div className="new-chat" onClick={() => setMessageScreen(true)}>
                <div>
                  <h3>New Conversation</h3>
                  <p>We typically reply in a few minutes</p>
                </div>
                <span>➤</span>
              </div>
            </div>
          ) : (
            <div className="message-content">
              <h2>Start a new chat</h2>

              <div className="new-chat message-card">
                <div>
                  <h3>New Conversation</h3>
                  <p>We typically reply in a few minutes</p>
                </div>
                <span>➤</span>
              </div>

              <h2 className="recent-title">Recent</h2>

              <div className="recent-chat">
                <small>
                  Customer Support <span>now</span>
                </small>
                <p>Welcome to PropEA, if you need help...</p>
              </div>
            </div>
          )}

          <div className="chat-footer">
            <button onClick={() => setMessageScreen(false)}>⌂</button>
            <button onClick={() => setMessageScreen(true)}>▢</button>
            <span>PropEA Support</span>
          </div>
        </div>
      )}
    </>
  );
}