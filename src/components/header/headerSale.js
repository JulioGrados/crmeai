import { BoardHeaderContainer, BoardHeaderDiv } from './styles'
import { ProgressLeadAdd } from '../pipeSale/progressLeadAdd'
export const BoardHeaderSale = ({ progresses }) => {
  const initial = progresses.find(item => item.key === 'initial')
  return (
    <BoardHeaderContainer>
      <BoardHeaderDiv>
        {initial && <ProgressLeadAdd name={initial.name} _id={initial._id} />}
      </BoardHeaderDiv>
    </BoardHeaderContainer>
  )
}
