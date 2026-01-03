import { Button, Input, Modal } from "antd";
import { sortBy, uniqueId } from "lodash";
import { useContext, useMemo, useState } from "react";
import { TodosContext } from "../../context/todoContext";
import styles from './TodoList.module.css'
import { Todo } from "../todo";
import type { ITodo } from "../../types";

export function TodoList() {
  const [value, setValue] = useState<string>('')
   const [filter, setFilter] = useState<string>("all");

  const context = useContext(TodosContext) 

  const isValid = value.trim()

  const onChange = (e) => {
    setValue(e.target.value)
  }

  const add = () => {
    if(context && isValid) {
      const existingTodo = context.todos.find((todo) => todo.title === value);
      if(!existingTodo){
        const todos = [
          ...context.todos,
          {
            id: Date.now(),
            title: value,
            completed: false,
        }];
        context.setTodos(todos);
        localStorage.setItem('todos', JSON.stringify(todos))
        setValue('')
      } else {
        alert('Задача уже существует')
      }
    }
  }

  const inWork = useMemo(() => {
    if(context){
      return context.todos.filter(item => item.completed === false).length
    }else {
      return 0;
    }
  }, [context])

  const isDone = useMemo(() => {
    if(context){
      return context.todos.filter(item => item.completed).length
    }else {
      return 0;
    }
  }, [context])

  const filteredTodos = useMemo(() => {
    if (!context || !context.todos) return [];

    switch(filter) {
      case 'in-work':
        return context?.todos.filter(item => !item.completed)
      case 'done':
        return context?.todos.filter(item => item.completed)
      default:
        return context.todos;
    }
  }, [context, filter])

  const clear = () => {
    Modal.confirm({
      title: 'Вы точно хотите удалить?',
      onOk: () => {
        if(context?.todos) {
        const newTodos:ITodo[] = []
        context.setTodos(newTodos)
        localStorage.removeItem('todos')
        localStorage.setItem('todos', JSON.stringify(newTodos))
    }
      }
    })
  }
  

  if(!context) return null
   
  return <div onKeyDown={(e) => {
    if(e.key === 'Enter') {
      add()
    }
  }}>
    <Input className={styles['input']} value={value} onChange={onChange} style={{width: '100%', marginBottom: 20}} placeholder="Что нужно сделать?"  />
    <Button disabled={!isValid} onClick={add} style={{width: '100%', marginBottom: 20}} type='primary'>Добавить</Button>
    <div className={styles["filter"]}>
      <Button className={styles['button']} type={filter === 'all' ? 'primary' : 'default'} onClick={() => setFilter('all')}>Все</Button>
      <Button className={styles['button']} type={filter === 'in-work' ? 'primary' : 'default'}  onClick={() => setFilter('in-work')}>В работе</Button>
      <Button className={styles['button']} type={filter === 'done' ? 'primary' : 'default'} onClick={() => setFilter('done')}>Выполненные</Button>
    </div>
    <div className={styles['content']}>
      {filteredTodos.length > 0 
      ? sortBy(filteredTodos, ['id']).map(todo => <Todo key={todo.id} {...todo} /> ) : <p>Список задач пуст. Добавьте первую задачу!</p>}
    </div>
    <div className={styles['result']}>
      <div className={styles['count']}>Всего: <div>{context.todos.length}</div></div>
      <div className={styles['count']}>В работе: <div>{inWork}</div></div>
      <div className={styles['count']}>Выполнено: <div>{isDone}</div></div>
      <Button onClick={clear}>Очистить все</Button>
    </div>
  </div>
}