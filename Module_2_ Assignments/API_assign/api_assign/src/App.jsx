import { useState } from 'react'
import './App.css'
import UserList from "./UserList";
import TodoForm from "./TodoForm";


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>REST API Practice</h1>
      <UserList />
      <hr />
      <TodoForm />
    </div>
  );
}

export default App
