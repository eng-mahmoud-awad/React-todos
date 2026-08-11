// import Paginator from "../Components/Paginator"
import TodoList from "../Components/TodoList"
// import TodoSkeleton from "../Components/ui/TodoSkeleton"

// interface IProps {

// }

const Todos = () => {
  return (
    <div className="todos relative overflow-y-scroll z-1000 flex justify-center items-center flex-col bg-white min-w-screen min-h-screen p-10">

      <TodoList />
    </div>
  )
}

export default Todos