/*export default function Label(props) {
  {props.children}
  return {pro}
  /*<label htmlFor="film">Nome do filme:</label>;
}*/
import React from 'react'
export default function Label({ htmlFor, text }) {
  return <label htmlFor={htmlFor}>{text}</label>;
}
/*const Label = () => {
  return 
  <div> 
    <label htmlFor="film">Filme:</label>
  </div>
}
export default  Label;*/