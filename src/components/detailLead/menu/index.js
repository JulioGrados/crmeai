import { EventsMenuItem } from './itemMenu'

import {
  IconCall,
  IconWhatsapp,
  IconEnvelope,
  IconVoucher,
  IconUserLine,
  IconSale,
  IconUser
} from '../../icons'

import { PipeEventsMenu, PipeEventsMenuTotal } from './styles'

import { CallModal } from '../../call/callModal'
import { WhatsappModal } from '../../whatsapps/modal'
import { EmailModal } from '../../emails/modal'
import { SaleModal } from '../../sales/modal'
import { ReceiptModal } from '../../receipt/modal'
import { AccountModal } from '../../account/modal'
import { useDeals, usePipe } from '../../../hooks'

export const PipeMenu = ({ dialog }) => {
  const { deal } = useDeals()
  const { pipe } = usePipe()
  const disabled = deal.status !== 'Abierto' && pipe === 'deals'
  // console.log('deal', deal)
  return (
    <PipeEventsMenu>
      <CallModal menu disabled={disabled} dialog={value => dialog(value)}>
        <PipeEventsMenuTotal title='Llamar usuario'>
          <EventsMenuItem icon={<IconCall />} name='Llamada' />
        </PipeEventsMenuTotal>
      </CallModal>
      <WhatsappModal menu disabled={disabled} dialog={value => dialog(value)}>
        <PipeEventsMenuTotal title='Enviar whatsApp'>
          <EventsMenuItem
            icon={<IconWhatsapp size='12px' color='#010101' />}
            name='WhatsApp'
          />
        </PipeEventsMenuTotal>
      </WhatsappModal>
      <EmailModal menu disabled={disabled} dialog={value => dialog(value)}>
        <PipeEventsMenuTotal title='Enviar email'>
          <EventsMenuItem icon={<IconEnvelope />} name='Email' />
        </PipeEventsMenuTotal>
      </EmailModal>
      {pipe === 'deals' && (
        <SaleModal menu disabled={disabled} dialog={value => dialog(value)}>
          <PipeEventsMenuTotal title='Hacer orden'>
            <EventsMenuItem
              icon={<IconSale size='12px' color='#010101' />}
              name='Venta'
            />
          </PipeEventsMenuTotal>
        </SaleModal>
      )}
      {pipe === 'accounting' && (
        <AccountModal menu dialog={value => dialog(value)}>
          <PipeEventsMenuTotal title='Crear cuenta'>
            <EventsMenuItem icon={<IconUser size='14px' color='#9B9B9B' />} name='Cuenta' />
          </PipeEventsMenuTotal>
        </AccountModal>
      )}
      <ReceiptModal menu disabled={disabled} dialog={value => dialog(value)}>
        <PipeEventsMenuTotal title='Hacer comprobante'>
          <EventsMenuItem
            icon={<IconVoucher size='12px' color='#010101' />}
            name='Recibo'
          />
        </PipeEventsMenuTotal>
      </ReceiptModal>
    </PipeEventsMenu>
  )
}
