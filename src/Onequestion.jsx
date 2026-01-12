import React from 'react'
import { useState } from 'react';
import { AiOutlineMinus, AiOutlinePlus } from
'react-icons/ai';
const Onequestion = ({q}) => {

    const [ismore, setIsmore] = useState(false)
   const handleClick=()=>{
        setIsmore(!ismore)
    }

  return (
    <article className='question'>
        <header>
<h2>{q.title}</h2>
<button onClick={handleClick}className='question-btn'>{ismore?<AiOutlineMinus/>:<AiOutlinePlus/>}</button>

        </header>

{ismore&&<p>{q.info}</p>}

    </article>
  )
}

export default Onequestion
