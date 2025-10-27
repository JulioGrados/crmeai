import { IconClock } from '../icons'
import moment from 'moment'
import {
  NotificationIcon,
  NotificationList,
  NotificationCircle,
  NotificationTime,
  NotificationTimeHour,
  NotificationTimeStatus,
  NotificationButton
} from './styles'

import { useState, useEffect } from 'react'
import { useAssessor, useSession } from '../../hooks'

export const NotificationsNews = ({ activeMenu, changeMenu }) => {
  const [clockState, setClockState] = useState(0)
  const [status, setStatus] = useState(false)
  const { assessors, updateStage } = useAssessor()
  const { user } = useSession()
  useEffect(() => {
    setInterval(() => {
      setClockState(moment().format('HH:mm:ss'))
    }, 1000)
  }, [])

  useEffect(() => {
    if (user && assessors) {
      const assessor = assessors.find(item => item.username === user.username)
      if (assessor) {
        setStatus(assessor.stage)
      }
    }
  }, [assessors])

  const handleChangeState = async () => {
    const assessor = assessors.find(item => item.username === user.username)
    if (assessor) {
      const resp = await updateStage(assessor._id, {
        stage: !assessor.stage
      })
      setStatus(resp.stage)
    }
  }
  return (
    <>
      <NotificationIcon
        onClick={() => {
          activeMenu === 'noti' ? changeMenu('') : changeMenu('noti')
        }}
      >
        <NotificationCircle status={status}>
          <IconClock />
        </NotificationCircle>
        <NotificationTime>
          <NotificationTimeHour>
            {clockState}
          </NotificationTimeHour>
          <NotificationTimeStatus>{status ? 'Trabajando' : 'Fuera'}</NotificationTimeStatus>
        </NotificationTime>
      </NotificationIcon>
      {activeMenu === 'noti' && (
        <NotificationList>
          <NotificationButton onClick={handleChangeState} status={status}>
            {status ? 'Marcar salida' : 'Marcar ingreso'}
          </NotificationButton>
        </NotificationList>
      )}
    </>
  )
}
