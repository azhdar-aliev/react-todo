import { Flex, Divider } from 'antd'
import { useState } from 'react'
import type { ITodo } from './types'
import styles from './App.module.css'
import { TodosContext } from './context/todoContext'
import { TodoList } from './components/input/TodoList'


function App() {
  const [todos, setTodos] = useState<ITodo[]>( () => {
    const localData = localStorage.getItem('todos')
    if(localData) {
      const data = JSON.parse(localData) as ITodo[]
      console.log(data);
    }
    return []
  })

  return (
    <TodosContext.Provider value={{todos, setTodos}}>
    <div className={styles['container']}  >
      <Flex justify='center'>
        <h1 className={styles['title']}>Todo List</h1>
      </Flex>
      <Divider />

      <TodoList />
       
    </div>
    </TodosContext.Provider>
  )
}



export default App
