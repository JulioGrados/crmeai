import { useCharges, useDeals, useSession } from '../../hooks'
import { useEffect, useState } from 'react'

import {
  LeadHeader,
  LeadHeaderTitle,
  LeadInfoBody,
  LeadInfoBodyText,
  LeadInfoBodyPart,
  LeadInfoBodyItem,
  LeadInfoBodyItemInput,
  LeadInfoBodyItemSearch
} from '../leadEdit/styles'
import { PaycashBody, PaycashBodyBottom, PaycashBodyMenssage } from './styles'

export const PaymentPaycash = ({ current }) => {
  const [amount, setAmount] = useState(0)
  const [money, setMoney] = useState(0)
  const [menssage, setMenssage] = useState('')
  const [status, setStatus] = useState('Pause')
  const { deal, update } = useDeals()
  const { loggedUser } = useSession()
  const { loading, error, create } = useCharges({ dealId: deal._id })

  useEffect(() => {
    if (deal && deal.money) {
      setMoney(deal.money)
    }
  }, [deal])

  const handleReference = async () => {
    setMenssage('Espere...!')
    const data = {
      deal: deal,
      linked: {
        names: current.firstName + ' ' + current.lastName,
        ref: current._id
      },
      company: deal.company ? deal.company : undefined,
      amount: amount,
      money: money && money.code,
      assigned: {
        username: loggedUser.username,
        ref: loggedUser._id
      }
    }
    const resp = await create(data)
    if (resp.success) {
      setStatus('Go')
      setMenssage('Se creo satisfactoriamente!')
    } else {
      setStatus('Error')
      setMenssage('Ocurrio un error, vuelve a intentarlo!')
    }
  }

  return (
    money && (<PaycashBody>
        <LeadHeader isSide >
          <LeadHeaderTitle >
            Referencia en Paycash
          </LeadHeaderTitle>
        </LeadHeader>
        <LeadInfoBody >
          <LeadInfoBodyText >
            Crea un referencia de pago en paycash, tipo de moneda {money.code}, con una duración de 7 días.
          </LeadInfoBodyText>
          {
            menssage && <PaycashBodyMenssage status={status}>{menssage}</PaycashBodyMenssage>
          }
          <LeadInfoBodyPart >
            <LeadInfoBodyItem >
              <LeadInfoBodyItemInput
                placeholder='Ingresar monto'
                name='amount'
                value={amount}
                onChange={value => setAmount(value)}
              />
              <PaycashBodyBottom onClick={handleReference}>
                +
              </PaycashBodyBottom>
            </LeadInfoBodyItem>
          </LeadInfoBodyPart>
        </LeadInfoBody>
      </PaycashBody>)
  )
}
