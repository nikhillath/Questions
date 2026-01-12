import React from 'react'
import Onequestion from './Onequestion'

const Question = ({questions}) => {
  return (
    <div>
      {questions.map((q)=>{
      return(
        <section className='container'>
<Onequestion key={q.id} q={q}/>
        </section>
      )
    })
  }
    </div>
  )
}

export default Question
