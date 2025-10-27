import { BoardSale, BoardHeader } from '../../containers'
import { useProgress } from '../../hooks'
export const Sales = () => {
  const { loading, progresses } = useProgress({ pipe: 'deals' })
  return (
    <>
      {progresses && (
        <>
          {/* <BoardHeader progresses={progresses} loading={loading} /> */}
          <BoardSale progresses={progresses} loading={loading} type='sale' />
        </>
      )}
    </>
  )
}
