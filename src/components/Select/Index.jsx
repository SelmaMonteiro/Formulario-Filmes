import React from "react";

export default function Select({ id, name, children }) {
  return <select id={id} name={name}>{children}</select>;
}