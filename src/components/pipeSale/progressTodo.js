import { Spin } from '../base'
import { Progresses } from './styles'
import { ProgressItem } from './progressItem'
import { LeadList } from '../lead/leadList'
import { LeadItem } from '../lead/leadItem'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { usePipe } from '../../hooks'

export const ProgressTodo = ({ loading, list, onDragEnd, type }) => {
  if (loading) {
    return <Spin />
  }
  const { pipe, root } = usePipe()
  return (
    <Progresses>
      <DragDropContext onDragEnd={onDragEnd}>
        {list.map((progress, index) => {
          return (
            <ProgressItem {...progress} key={progress._id} type={type}>
              <Droppable
                isDropDisabled={progress.key !== 'progress'}
                droppableId={progress._id}
                key={progress.order.toString()}
              >
                {provided => (
                  <div ref={provided.innerRef}>
                    <LeadList>
                      {progress.items.map((item, index) => (
                        <>
                          <Draggable
                            isDragDisabled={
                              item.status !== 'Abierto' &&
                              item.status !== 'Perdido' &&
                              pipe === 'deals'
                            }
                            key={item._id.toString()}
                            draggableId={item._id}
                            index={index}
                          >
                            {provided => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                style={{
                                  ...provided.draggableProps.style,
                                  padding: 2,
                                  marginBottom: 0
                                }}
                              >
                                <LeadItem {...item} url={'tratos'} />
                              </div>
                            )}
                          </Draggable>
                        </>
                      ))}
                    </LeadList>
                  </div>
                )}
              </Droppable>
            </ProgressItem>
          )
        })}
      </DragDropContext>
    </Progresses>
  )
}
