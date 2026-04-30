// import { useState } from 'react'
// import { Assignment } from "../types.tsx";
import Assignments from "./components/Assignments"
import { AssignmentsProvider } from "./context/AssignmentsContext"
import './App.css'

export default function App() {
  // const [count, setCount] = useState(0)

  return (

    <AssignmentsProvider>
      <Assignments />
    </AssignmentsProvider>
    
  )
}

