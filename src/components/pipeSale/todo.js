import { BoardTodo } from '../../containers/todo/boardTodo'
import { useProgress } from '../../hooks'
export const Todo = () => {
  const { loading, progresses } = useProgress({ pipe: 'deals' })
  return (
    <>
      {progresses && (
        <>
          {/* <BoardHeader progresses={progresses} loading={loading} /> */}
          <BoardTodo progresses={progresses} loading={loading} type='sale' />
        </>
      )}
    </>
  )
}
