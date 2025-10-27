import { ProgressTodo } from '../../components/pipeSale/progressTodo'
import { useDeals } from '../../hooks'

export const BoardTodo = ({ progresses, loading, type }) => {
  const { update, general, move } = useDeals()

  progresses.forEach(item => {
    const dealGroup = general.find(group => group.progress === item._id)
    // dealGroup &&
    //   (dealGroup.deals = dealGroup.deals
    //     .slice()
    //     .sort((a, b) => new Date(a.startDate) - new Date(b.startDate)))

    item.items = dealGroup ? dealGroup.deals : []
    // item.total = item.items.length
    item.delay = item.items.filter(deal => {
      return deal.statusActivity === 'delay'
    }).length
    item.todo = item.items.filter(deal => {
      return deal.statusActivity === 'todo'
    }).length
    item.done = item.items.filter(deal => {
      return deal.statusActivity === 'done'
    }).length
    item.now = item.items.filter(deal => {
      return deal.statusActivity === 'now'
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
      const progress = {
        name: progressItem.name,
        ref: progressItem._id
      }
      const resp = await update(draggableId, { progress })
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
    <ProgressTodo
      loading={loading}
      list={progresses}
      type={type}
      onDragEnd={handleDragEnd}
    />
  )
}
