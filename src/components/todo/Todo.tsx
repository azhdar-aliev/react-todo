import { Button, Checkbox, Input, Modal } from "antd";
import type { ITodo } from "../../types";
import { useContext, useState } from "react";
import { CloseOutlined, EditOutlined, SaveOutlined } from "@ant-design/icons";
import { TodosContext } from "../../context/todoContext";
import styles from './Todo.module.css'

export function Todo({ id, title, completed }: ITodo) {
  const [edit, setEdit] = useState(false);
  const [val, setVal] = useState(title);
  const [check, setCheck] = useState(completed);

  const context = useContext(TodosContext)

  const onChange = (e) => {
    const newCheck = e.target.checked
    setCheck(newCheck);
    if(context?.todos) {
      const checkTodo = context.todos.find(item => item.id === id)
      if(checkTodo){
        checkTodo.completed = newCheck;
        const newTodosCheck = context.todos.filter(item => item.id !== id)
        context.setTodos([
          ...newTodosCheck,
          checkTodo
        ])
      }
    }

  };
  const onChangeVal = (e) => {
    setVal(e.target.value);
  };

  const onEdit = () => {
    setEdit(!edit);
  };
  const onDelete = () => {
    Modal.confirm({
      title: 'Вы точно хотите удалить?',
      onOk: () => {
        if(context?.todos) {
        const newTodos = context.todos.filter(item => item.id !== id)
        context.setTodos(newTodos)
        localStorage.removeItem('todos')
        localStorage.setItem('todos', JSON.stringify(newTodos))
    }
      }
    })
  
  };


  const save = () => {

    if(context?.todos) {
      const existTodo = context.todos.find(item => item.id === id)
      if(existTodo){
        existTodo.title = val;
        const newTodos = context.todos.filter(item => item.id !== id)
        context.setTodos([
          ...newTodos,
          existTodo
        ])
      }
    }
    onEdit()
  };

  // сделать стили
  // при нажатии на галочку зачеркивался 
  // исправить количесво "В работе"
  // добавить колтчество "Выполнено"

  return (
    <div>
      <div className={`${styles['content']} ${completed && styles["strikethrough"]}`}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
          height: 20,
          borderRadius: 10,
          // width: '100%',
          padding: 10,
          // border: "1px solid grey",
          background: "#f1f1f1",
        }}
      >
        {edit ? (
          <Input
            value={val}
            onChange={onChangeVal}
            type="text"
            defaultValue={title}
            suffix={
              <Button onClick={save}>
                <SaveOutlined />
              </Button>
            }
          />
        ) : (
          <>
            <Checkbox checked={check} onChange={onChange} /> {title}
            <div className={styles['edit']}>
            <Button onClick={onEdit}>
              <EditOutlined />
            </Button>
            <Button onClick={onDelete}>
              <CloseOutlined />
            </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
