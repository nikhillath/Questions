
import { useState } from 'react'
import list from './data'
import Question from './Question'
function App() {
const [questions, setQuestions] = useState(list)
  return (
<main>
<Question questions={questions}/>

</main>
    
  )
}

export default App
