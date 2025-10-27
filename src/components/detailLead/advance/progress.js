import {
  AdvancePipes,
  AdvancePipesItem,
  AdvancePipesItemDiv,
  AdvancePipesItemText,
  AdvancePipesItemIcon
} from './styles'
import { useDeals } from '../../../hooks'
import { IconNext } from '../../icons'

export const AdvanceProgress = ({
  progresses,
  item,
  disabled,
  status,
  statusPayment,
  pipe
}) => {
  const { deal, update } = useDeals()

  const changeValue = progress => {
    if (!disabled && progress.key === 'progress') {
      const statusProgress = {
        name: progress.name,
        ref: progress._id
      }
      if (pipe === 'deals') {
        update(deal._id, { progress: statusProgress })
      } else {
        update(deal._id, { progressPayment: statusProgress })
      }
    }
  }

  const indexItem = progresses.findIndex(
    progress => item && progress._id === item._id
  )

  const indexArrow = indexItem + 1

  return (
    <>
      <AdvancePipes>
        {progresses.map((value, index) => {
          return (
            <AdvancePipesItem
              total={progresses.length}
              key={index}
              completed={indexItem >= index}
              onClick={() => changeValue(value)}
              title={value.name}
              pipe={pipe}
              status={status}
              statusPayment={statusPayment}
            >
              <AdvancePipesItemDiv>
                <AdvancePipesItemText>{value.name}</AdvancePipesItemText>
                {index !== 0 && index !== progresses.length && (
                  <AdvancePipesItemIcon
                    completed={indexArrow >= index}
                    pipe={pipe}
                    status={status}
                    statusPayment={statusPayment}
                  >
                    <IconNext />
                  </AdvancePipesItemIcon>
                )}
              </AdvancePipesItemDiv>
            </AdvancePipesItem>
          )
        })}
      </AdvancePipes>
    </>
  )
}
