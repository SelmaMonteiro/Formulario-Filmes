import React from 'react'

export default function Input({ id, type = "text", name, children }) {
  if (type === "radio" && children) { /* se o tipo for radio, vai rodar uma children (tudo que tiver na tag/componente, vai rodar) */
    return <div>{children}</div>;
  }

  return <input id={id} type={type} name={name} />;
}