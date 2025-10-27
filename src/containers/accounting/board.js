import { ProgressList } from '../../components'
import { useAccounting } from '../../hooks'

export const BoardAccounting = ({ progresses, loading, type }) => {
  const { update, list, move } = useAccounting()

  progresses.forEach(item => {
    const dealGroup = list.find(group => group.progress === item._id)
    item.items = dealGroup ? dealGroup.deals : []
    item.total = item.items.length
    item.alert = item.items.filter(deal => {
      return deal.statusActivity === 'delay'
    }).length
  })

  const handleDragEnd = async result => {
    const { destination, source, draggableId } = result
    if (!destination) {
      return
    }

    move(
      source.droppableId,
      source.index,
      destination.droppableId,
      destination.index
    )

    if (destination && source.droppableId !== destination.droppableId) {
      const progressItem = progresses.find(
        item => item._id === destination.droppableId
      )
      const progressPayment = {
        name: progressItem.name,
        ref: progressItem._id
      }

      const resp = await update(draggableId, { progressPayment })
      if (!resp.success) {
        move(
          destination.droppableId,
          destination.index,
          source.droppableId,
          source.index
        )
      }
    }
  }

  return (
    <ProgressList
      loading={loading}
      list={progresses}
      type={type}
      onDragEnd={handleDragEnd}
    />
  )
}
