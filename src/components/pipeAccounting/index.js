import { Container, Section } from '../base'
import { BoardAccounting } from '../../containers'
import { useProgress } from '../../hooks'

export const Accounting = () => {
  const { loading, progresses } = useProgress({ pipe: 'accounting' })
  return (
    <Section>
      <BoardAccounting progresses={progresses} loading={loading} type='accounting' />
    </Section>
  )
}
