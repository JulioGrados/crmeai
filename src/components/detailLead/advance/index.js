import moment from 'moment'
import { getFullName } from 'utils/functions/user'
import { Box } from '../../base'
import { AdvanceProgress } from './progress'
import {
  AdvanceMain,
  AdvanceMainTitle,
  AdvanceMainInfo,
  AdvanceMainInfoSuccess,
  AdvanceMainInfoOpen,
  AdvanceMainInfoDanger,
  AdvanceMainInfoTraslate,
  AdvanceMainInfoPause,
  AdvanceMainStatus,
  AdvanceMainItems,
  AdvanceMainItem,
  AdvanceMainItemValue,
  AdvanceMainItemIcon,
  AdvanceMainItemCode,
  AdvanceAccountingPayment,
  AdvanceMainInfoAssesor,
  AdvanceMainInfoAssesorCircle,
  AdvanceMainInfoAssesorUser,
  AdvanceMainInfoAssesorNames,
  AdvanceMainInfoAssesorPosition
} from './styles'
import {
  useProgress,
  useDeals,
  usePipe,
  useLeads,
  useCalls,
  useSession
} from '../../../hooks'
import { SaleModal } from '../../sales/modal'
import { LostModal } from '../../lead/lostModal'
import { TraslateModal } from '../../lead/traslateModal'
import { PauseModal } from '../../lead/pauseModal'
import { IconUserLine, IconCompany } from '../../icons'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { ReassignedModal } from '../../lead/reassignedModal'

import { CurrencyModal } from '../../currency/currencyModal'
import getUnicodeFlagIcon from 'country-flag-icons/unicode'

export const Advance = ({ sales = {}, calls = {}, company = {} }) => {
  const router = useRouter()
  const { pipe } = usePipe()
  const { deal, update, winner, error } = useDeals()
  const { user } = useLeads()
  let { current } = useLeads()
  const { loggedUser } = useSession()

  const [dialog, setDialog] = useState(false)
  const [country, setCountry] = useState('NN')

  const [students, changeStudents] = useState([])
  const { progress, progressPayment, status, statusPayment, assessor } = deal || {}
  const { progresses } = useProgress({ pipe })
  const { create, update: updateCall } = useCalls()

  const currentProgress = progresses.find(
    item =>
      progress &&
      (item._id === progress.ref ||
        (progressPayment && item._id === progressPayment.ref))
  )
  // console.log('deal', deal)
  const handleReOpen = async () => {
    const dataCall = {
      asigned: deal.assessor,
      fulldate:
        moment()
          .utc()
          .format('YYYY-MM-DD') +
        ' ' +
        moment().format('HH:mm'),
      date: moment()
        .utc()
        .format('YYYY-MM-DD'),
      hour: moment().format('HH:mm'),
      deal: deal._id,
      linked: {
        names: current.names,
        ref: current._id
      },
      number: calls.length + 1,
      name: 'Llamada ' + (calls.length + 1)
    }

    const statusProgress =
      progresses && progresses.find(item => item.key === 'initial')
    if (deal) {
      const resp = await create(dataCall)
      await update(deal._id, {
        status: 'Abierto',
        statusPayment: 'Sale',
        progressPayment: {},
        progress: {
          name: statusProgress.name,
          ref: statusProgress._id
        },
        startDate: new Date()
      })
    }
  }

  const handleWinner = async () => {
    const resp = await winner(deal._id, { ...deal })
    if (!resp.success) {
      alert('Error al dar como ganado el trato', error)
    }
  }

  const handlePayment = async () => {
    const statusProgress =
      progresses && progresses.find(item => item.key === 'progress' && item.name === 'Sin deuda')
    console.log('statusProgress', statusProgress)
    const resp = await update(deal._id, {
      ...deal,
      status: 'Abierto',
      statusPayment: 'Pago',
      progress: {
        name: 'Sin deuda',
        ref: '614b68fa8c48040f5e551036'
      }
    })
    if (resp.success) {
      // console.log(resp)
      // removeCall(deal._id)
      // removeTimeline(deal._id)
      // user && user._id && removeEmail(user._id)
      // user && user._id && removeSale(user._id)
      // router.push('/contabilidad')
    }
  }

  const showChangeStatus = status === 'Abierto' && pipe === 'deals'
  const showStatus = status !== 'Abierto' && pipe === 'deals'
  const isDisabled = status !== 'Abierto' && pipe === 'deals'
  if (!current) {
    current = {}
  }

  if (!company) {
    company = {}
  }

  useEffect(() => {
    if (deal) {
      changeStudents(deal.students)
    }
  }, [deal])

  let value = 0
  if (students) {
    students.forEach((student, idx) => {
      student.courses &&
        student.courses.forEach(course => (value = value + course.price))
    })
  }

  useEffect(() => {
    deal && deal.money && setCountry(deal.money.code)
  }, [deal])

  return (
    <Box>
      <AdvanceMain>
        <div>
          <AdvanceMainTitle title='Nombre de usuario de negocio'>
            Negocio {getFullName(current)} {getUnicodeFlagIcon(country)}
          </AdvanceMainTitle>
          <AdvanceMainItems>
            <AdvanceMainItem>
              {
                deal && deal.money && (
                  <>
                    <AdvanceMainItemIcon>{deal.money.symbol}</AdvanceMainItemIcon>
                    <AdvanceMainItemValue>{value}.00</AdvanceMainItemValue>
                    <CurrencyModal menu disabled={isDisabled} dialog={value => setDialog(value)}>
                      <AdvanceMainItemCode>{deal.money.code}</AdvanceMainItemCode>
                    </CurrencyModal>
                  </>
                )
              }
            </AdvanceMainItem>
            <AdvanceMainItem>
              <AdvanceMainItemIcon>
                <IconUserLine />
              </AdvanceMainItemIcon>
              <AdvanceMainItemValue>
                {getFullName(current)}
              </AdvanceMainItemValue>
            </AdvanceMainItem>
            {company && (
              <AdvanceMainItem>
                <AdvanceMainItemIcon>
                  <IconCompany size='12px' />
                </AdvanceMainItemIcon>
                <AdvanceMainItemValue>{company.name}</AdvanceMainItemValue>
              </AdvanceMainItem>
            )}
          </AdvanceMainItems>
        </div>
        <AdvanceMainInfo>
          <AdvanceMainInfoAssesor>
            {
              assessor && assessor.username && (
                <>
                  <AdvanceMainInfoAssesorCircle>{assessor.username.replace(/[^A-Z]/g, '')}</AdvanceMainInfoAssesorCircle>
                  <AdvanceMainInfoAssesorUser>
                    <AdvanceMainInfoAssesorNames>{assessor.username}</AdvanceMainInfoAssesorNames>
                    <AdvanceMainInfoAssesorPosition>Asesor</AdvanceMainInfoAssesorPosition>
                  </AdvanceMainInfoAssesorUser>
                </>
              )

            }
          </AdvanceMainInfoAssesor>
          {showChangeStatus && (
            <>

              {
                assessor && loggedUser && loggedUser._id.toString() !== assessor.ref.toString() && (
                  <ReassignedModal deal={deal}>
                    <AdvanceMainInfoPause title='Usuario Reasignado'>
                      Reasignar
                    </AdvanceMainInfoPause>
                  </ReassignedModal>
                )
              }
              <TraslateModal deal={deal}>
                <AdvanceMainInfoTraslate title='Usuario Trasladado'>
                  Trasladar
                </AdvanceMainInfoTraslate>
              </TraslateModal>
              <LostModal deal={deal}>
                <AdvanceMainInfoDanger title='Usuario Perdido'>
                  Perdido
                </AdvanceMainInfoDanger>
              </LostModal>
              <AdvanceMainInfoSuccess title='Usuario cliente' onClick={handleWinner}>
                Ganado
              </AdvanceMainInfoSuccess>
            </>
          )}
          {
            pipe === 'accounting' && statusPayment !== 'Pago' && (
              (
                <AdvanceAccountingPayment
                  title='Pago completo'
                  onClick={handlePayment}
                >
                  Pago completo
                </AdvanceAccountingPayment>
              )
            )
          }
          {showStatus && (
            <>
              <AdvanceMainStatus status={status}>{status}</AdvanceMainStatus>
              <AdvanceMainInfoOpen
                onClick={handleReOpen}
                title='Usuario Prospecto'
              >
                Reabrir
              </AdvanceMainInfoOpen>
            </>
          )}
        </AdvanceMainInfo>
      </AdvanceMain>
      <AdvanceProgress
        disabled={isDisabled}
        progresses={progresses}
        status={status}
        statusPayment={statusPayment}
        pipe={pipe}
        item={currentProgress}
        name={currentProgress && currentProgress.name}
      />
    </Box>
  )
}
