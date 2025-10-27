import { Container } from '../../components/base'
import { BoardHeaderSale } from '../../components/header/headerSale'

export const BoardHeader = ({ progresses }) => {
  return (
    <Container>
      <BoardHeaderSale progresses={progresses} />
    </Container>
  )
}
