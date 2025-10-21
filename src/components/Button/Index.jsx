import React from 'react';

export default function Button({ text, type = "submit", onClick }) {
  return <button type={type} onClick={onClick}>{text}</button>;
}