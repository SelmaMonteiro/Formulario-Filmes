import React from 'react';

export default function Forms( {children} ) {
  return <form>{children}</form>;
}
/*const Form = (props) => {
    return(
    <div className='Forms'> 
    {props.children} 
    </div>
    )
}
export default Form;*/
/* {props.children}/ {children} = tudo que estiver dentro da tag criada, nesse caso Forms, será considerada Children*/