export interface ITodo {
  id: string
  title: string
  completed: boolean
}

export interface IContext {
  todos: ITodo[],
  setTodos: (value: ITodo[]) => void
}
