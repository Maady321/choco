import React from 'react';
import '../styles/Message.css';

/**
 * Message Component
 * Displays the final heartfelt message
 */
const Message = () => {
  return (
    <section className="message">
      <div className="message-content">
        <p className="message-text">
          This isn't a replacement.
        </p>
        <p className="message-text emphasis">
          It's just my way of saying you matter to me.
        </p>
      </div>
    </section>
  );
};

export default Message;
