import { useEffect, useState } from 'react'
import { getNamesUser } from 'utils/functions/migo'
import { useDeals, useLeads, useReceipt, useSale, useSession, useStorage, usePipe, useCompanies } from '../../hooks'
import { SelectAssessor } from '../assessor/selectAssessor'
import { Alert, Checkbox, File, FormItem, Input, Spin } from '../base'
import { FormFooter } from '../base/form/styles'
import {
  BillSelection,
  BillSelectionText,
  OrdenItemList,
  OrderItemCol,
  OrderItemCol5,
  OrderItemCol6,
  SaleFormActionBtn
} from '../sales/styles'

import {
  ReceiptHeader,
  ReceiptTitle,
  ReceiptOrders,
  ReceiptBill,
  ReceiptOrder,
  ReceiptOrderInput,
  ReceiptOrderItem,
  ReceiptOrdenTitle,
  ReceiptOrdenBody,
  ReceiptOrdenBodyItem,
  ReceiptOrdenName,
  ReceiptOrdenText,
  ReceiptBody
} from './styles'

import {
  LeadInfoBodyItemBill,
  LeadInfoBodyItemInput,
  LeadInfoBodyItemSearch
} from '../leadEdit/styles'

import { IconSearch } from '../icons'
import { SelectDocument } from '../leadForm/selectDocument'

export const Bill = ({ sale, orders, receipt, onSuccess }) => {
  const { loggedUser } = useSession()
  const { user } = useLeads()
  const { pipe } = usePipe()
  const { company } = useCompanies()
  const { update: updateSale } = useSale(user._id)
  const { deal } = useDeals()
  const { client } = deal
  const { create, facture, send, update, error } = useReceipt({ dealId: deal._id })
  const [tickets, setTickets] = useState([])
  const [submit, setSubmit] = useState(false)
  const [errorDni, setErroDni] = useState('')
  // console.log('receipt', receipt)
  const { storage, setItem, setItems } = useStorage({
    ...receipt,
    action: false,
    firstName: receipt ? receipt.firstName : client.firstName,
    lastName: receipt ? receipt.lastName : client.lastName,
    document: receipt ? receipt.document : client.document,
    dni: receipt ? receipt.dni : client.dni,
    email: receipt ? receipt.email : client.email,
    ruc: receipt ? receipt.ruc : company ? company.ruc : '',
    businessName: receipt ? receipt.businessName : company ? company.businessName : '',
    address: receipt ? receipt.address : company ? company.address : '',
    send: receipt ? receipt.send : company ? company.send : '',
    isBill: receipt ? receipt.isBill : false,
    status: receipt ? receipt.status : 'Pendiente',
    amount: receipt ? receipt.amount : 0,
    money: receipt ? receipt.money : '',
    assigned: receipt
      ? receipt.assigned
      : {
          username: loggedUser.username,
          ref: loggedUser._id
        }
  })

  const handleSend = async () => {
    setSubmit(true)
    setErroDni('')
    const resp = await send(storage)
    if (resp.success) {
      onSuccess && onSuccess(resp)
      setSubmit(false)
    } else {
      setSubmit(false)
    }
  }

  const onDocument = document => {
    setItem('document', document.value)
  }

  const validateFacture = (body) => {
    console.log('body', body)
    if (body.ruc && body.businessName && body.address && validateEmail(body.send)) {
      return true
    } else {
      return false
    }
  }

  const validateTicket = (body) => {
    if (body.firstName && body.lastName && validateEmail(body.email)) {
      return true
    } else {
      return false
    }
  }

  const validateEmail = (mail) => {
    if (/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(mail)) {
      return (true)
    }
    return (false)
  }

  const handleFacture = async () => {
    // console.log('entro clic')
    setSubmit(true)
    setErroDni('')

    storage.dni = storage.dni && storage.dni.replace(/ /g, '')
    const valid = storage.isBill ? validateFacture(storage) : validateTicket(storage)
    if (valid) {
      if (!storage.isBill && company) {
        if (window.confirm('Este trato tiene una EMPRESA asociada, estás seguro que deseas emitir una boleta de venta y no una FACTURA?')) {
          storage.names = storage.firstName + ' ' + storage.lastName
          if ((storage.amount <= 700 && storage.dni === '') || (storage.document !== 'DNI' || storage.document !== 'Carné de Extranjería' || storage.document !== 'Pasaporte')) {
            delete storage.document
            delete storage.dni
          }
          const resp = await facture(receipt._id, storage)
          if (resp.success) {
            onSuccess && onSuccess(resp)
            setSubmit(false)
          } else {
            setSubmit(false)
          }
        }
      } else {
        storage.names = storage.firstName + ' ' + storage.lastName
        if ((storage.amount <= 700 && storage.dni === '') || (storage.document !== 'DNI' || storage.document !== 'Carné de Extranjería' || storage.document !== 'Pasaporte')) {
          delete storage.document
          delete storage.dni
        }
        const resp = await facture(receipt._id, storage)
        if (resp.success) {
          onSuccess && onSuccess(resp)
          setSubmit(false)
        } else {
          setSubmit(false)
        }
      }
    } else {
      setErroDni('Los datos del formulario, no están o son correctos.')
      setSubmit(false)
    }
  }

  const handleSubmit = async () => {
    setSubmit(true)
    setErroDni('')
    const formData = new window.FormData()
    storage.names = storage.firstName + ' ' + storage.lastName
    storage.code = (storage.serie && storage.sequential) ? storage.serie + '-' + storage.sequential : null
    storage.deal = deal
    storage.sale = sale
    storage.dni = storage.dni && storage.dni.replace(/ /g, '')

    if (!storage.code) {
      delete storage.code
    }
    if (!storage.serie) {
      delete storage.serie
    }
    if (!storage.sequential) {
      delete storage.sequential
    }
    if (!storage.money) {
      storage.money = sale && sale.money
    }
    if (storage.file) {
      formData.append('file', storage.file)
    }
    const duplicateStorage = storage
    duplicateStorage.deal.students = []
    duplicateStorage.sale.orders = []
    duplicateStorage.orders.forEach(item => {
      item.course = {}
    })
    formData.append('data', JSON.stringify(duplicateStorage))
    console.log('duplicateStorage', duplicateStorage)

    if (!receipt) {
      const resp = await create(formData)

      if (resp.success) {
        sale.orders.forEach(element => {
          const item = resp.orders.find(order => (
            order._id && element._id && order._id.toString() === element._id.toString()
          ))
          element.status = item ? item.status : element.status
        })
        await updateSale(sale._id, sale, user._id, true)
        onSuccess && onSuccess(resp)
        setSubmit(false)
      } else {
        setSubmit(false)
      }
    } else {
      const resp = await update(receipt._id, formData)

      if (resp.success) {
        sale.orders.forEach(element => {
          const item = resp.orders.find(order => (
            order._id && element._id && order._id.toString() === element._id.toString()
          ))
          element.status = item ? item.status : element.status
        })
        await updateSale(sale._id, sale, user._id, true)
        onSuccess && onSuccess(resp)
        setSubmit(false)
      } else {
        setSubmit(false)
      }
    }
  }

  useEffect(() => {
    if (orders) {
      orders.map(order => {
        order.checked = false
      })
      setTickets(orders)
    }
  }, [orders])

  const handleCheked = (index) => {
    const items = orders.map((order, idx) => {
      if (idx === index) {
        order.checked = !order.checked
      }
      return order
    })
    const selects = items.filter(order => {
      return order.checked && order
    })
    let amount = 0
    selects.forEach(element => {
      amount = amount + element.amount
    })

    setItems({
      amount: amount,
      orders: selects
    })
    setTickets(items)
  }

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleSearch = async () => {
    try {
      setItem('loadingSearch', true)
      const { firstName, lastName } = await getNamesUser(storage.dni)
      setItems({
        firstName,
        lastName,
        names: firstName + ' ' + lastName
      })
      setErroDni('')
    } catch (error) {
      console.error('error', error)
      setErroDni(error.data && error.data.message)
    }
  }

  return (
    <>
      <ReceiptBody>
        <ReceiptHeader>
          <ReceiptTitle>Ordenes</ReceiptTitle>
        </ReceiptHeader>
        <ReceiptOrders>
          {
            tickets.map((order, idx) => (
              <ReceiptOrder key={idx}>
                {
                  (order.status !== 'Cancelada' && order.status !== 'Usada')
                    ? (
                      <ReceiptOrderInput type='radio' checked={order.checked} onClick={() => handleCheked(idx)}/>
                      )
                    : (
                       <ReceiptOrderInput type='radio' checked={order.checked} disabled />
                      )
                }
                <ReceiptOrderItem checked={order.checked} status={order.status}>
                  <ReceiptOrdenTitle>Orden {order.quotaNumber}</ReceiptOrdenTitle>
                  <ReceiptOrdenBody>
                    <ReceiptOrdenBodyItem>
                      <ReceiptOrdenName>Usuario:</ReceiptOrdenName>
                      <ReceiptOrdenText>{order.student && order.student.names}</ReceiptOrdenText>
                    </ReceiptOrdenBodyItem>
                    <ReceiptOrdenBodyItem>
                      <ReceiptOrdenName>Curso:</ReceiptOrdenName>
                      <ReceiptOrdenText>{order.course && order.course.name}</ReceiptOrdenText>
                    </ReceiptOrdenBodyItem>
                    <ReceiptOrdenBodyItem>
                      <ReceiptOrdenName>Monto:</ReceiptOrdenName>
                      <ReceiptOrdenText>{order.money && order.money.symbol} {order.amount} {order.money && order.money.code}</ReceiptOrdenText>
                    </ReceiptOrdenBodyItem>
                  </ReceiptOrdenBody>
                </ReceiptOrderItem>
              </ReceiptOrder>
            ))
          }
        </ReceiptOrders>
        <ReceiptHeader>
          <ReceiptTitle>Información</ReceiptTitle>
        </ReceiptHeader>
        <ReceiptBill>
          <Input
            hidden
            type='text'
            placeholder='action'
            name='action'
            required
            value={true}
          />
          {
            !storage.isCompleted && (
              <>
                <OrdenItemList>
                  <OrderItemCol>
                    <BillSelection>
                      <Checkbox
                        name='isBill'
                        value={storage.isBill}
                        onChange={handleChange}
                      />
                      <BillSelectionText>
                        ¿Deseas establecer una factura?
                      </BillSelectionText>
                    </BillSelection>
                  </OrderItemCol>
                </OrdenItemList>
              </>
            )
          }
          <OrdenItemList>
                  <OrderItemCol>
                    <BillSelection>
                      <Checkbox
                        name='exonerated'
                        value={storage.exonerated}
                        onChange={handleChange}
                      />
                      <BillSelectionText>
                        ¿Es una exportación de servicios?
                      </BillSelectionText>
                    </BillSelection>
                  </OrderItemCol>
                </OrdenItemList>
          <OrdenItemList>
            {
              storage.isBill
                ? (
                  <>
                    <OrderItemCol5>
                      <FormItem label='RUC'>
                        <Input
                          disabled
                          type='text'
                          placeholder='RUC'
                          name='ruc'
                          required
                          value={storage.ruc}
                          onChange={handleChange}
                        />
                      </FormItem>
                    </OrderItemCol5>
                    <OrderItemCol5>
                      <FormItem label='Razón Social'>
                        <Input
                          disabled
                          placeholder='Razón Social'
                          name='businessName'
                          required
                          value={storage.businessName}
                          onChange={handleChange}
                        />
                      </FormItem>
                    </OrderItemCol5>
                    <OrderItemCol5>
                      <FormItem label='Dirección'>
                        <Input
                          disabled
                          placeholder='Dirección'
                          name='address'
                          required
                          value={storage.address}
                          onChange={handleChange}
                        />
                      </FormItem>
                    </OrderItemCol5>
                    <OrderItemCol5>
                      <FormItem label='Email'>
                        <Input
                          type='email'
                          placeholder='Email'
                          name='send'
                          value={storage.send}
                          onChange={handleChange}
                          required
                        />
                      </FormItem>
                    </OrderItemCol5>
                    <OrderItemCol5>
                      <FormItem label='Monto'>
                        <Input
                          disabled
                          type='text'
                          placeholder='Monto'
                          name='amount'
                          required
                          value={storage.amount}
                          onChange={handleChange}
                        />
                      </FormItem>
                    </OrderItemCol5>
                  </>
                  )
                : (
                  <>
                    <OrderItemCol6>
                      <FormItem label='Nombres'>
                        <Input
                          disabled
                          placeholder='Nombres'
                          name='firstName'
                          required
                          value={storage.firstName || ''}
                          onChange={handleChange}
                        />
                      </FormItem>
                    </OrderItemCol6>
                    <OrderItemCol6>
                      <FormItem label='Apellidos'>
                        <Input
                          disabled
                          placeholder='Apellidos'
                          name='lastName'
                          required
                          value={storage.lastName || ''}
                          onChange={handleChange}
                        />
                      </FormItem>
                    </OrderItemCol6>
                    <OrderItemCol6>
                      <FormItem label='Email'>
                        <Input
                          type='email'
                          placeholder='Email'
                          name='email'
                          value={storage.email}
                          onChange={handleChange}
                          required
                        />
                      </FormItem>
                    </OrderItemCol6>
                    <OrderItemCol6>
                      <FormItem label='Tipo de documento'>
                        <SelectDocument
                          name='document'
                          value={storage.document}
                          onSelect={onDocument}
                        />
                      </FormItem>
                    </OrderItemCol6>
                    <OrderItemCol6>
                      <FormItem label='Dni'>
                        <LeadInfoBodyItemBill>
                          <LeadInfoBodyItemInput
                            placeholder='DNI del lead'
                            name='dni'
                            value={storage.dni}
                            onChange={handleChange}
                          />
                          <LeadInfoBodyItemSearch onClick={handleSearch}>
                            <IconSearch size='12px' color='#fff' />
                          </LeadInfoBodyItemSearch>
                        </LeadInfoBodyItemBill>
                      </FormItem>
                    </OrderItemCol6>
                    <OrderItemCol6>
                      <FormItem label='Monto'>
                        <Input
                          disabled
                          type='text'
                          placeholder='Monto'
                          name='amount'
                          required
                          value={storage.amount}
                          onChange={handleChange}
                        />
                      </FormItem>
                    </OrderItemCol6>
                  </>
                  )
            }
          </OrdenItemList>
          {
            pipe === 'accounting' &&
            (
              <OrdenItemList>
                <OrderItemCol5>
                  <FormItem label='Serie'>
                    <Input
                      placeholder='Serie'
                      name='serie'
                      required
                      value={storage.serie || ''}
                      onChange={handleChange}
                    />
                  </FormItem>
                </OrderItemCol5>
                <OrderItemCol5>
                  <FormItem label='Número'>
                    <Input
                      placeholder='Número'
                      name='sequential'
                      required
                      value={storage.sequential || ''}
                      onChange={handleChange}
                    />
                  </FormItem>
                </OrderItemCol5>
                <OrderItemCol5>
                  <FormItem label='Recibo'>
                    <File required onChange={handleChange} name='file' file={storage.file || ''} />
                  </FormItem>
                </OrderItemCol5>
                <OrderItemCol5>
                  <FormItem label='Status'>
                    <Input
                      disabled
                      placeholder='Status'
                      name='status'
                      value={storage.status || ''}
                      onChange={handleChange}
                    />
                  </FormItem>
                </OrderItemCol5>
                <OrderItemCol5>
                  <FormItem label='Asesor'>
                    <SelectAssessor
                      name='assigned'
                      assessor={storage.assigned}
                      onChange={handleChange}
                    />
                  </FormItem>
                </OrderItemCol5>
              </OrdenItemList>
            )
          }
        </ReceiptBill>
      </ReceiptBody>
      {errorDni && <Alert type='error'>{errorDni}</Alert>}
      {error && <Alert type='error'>{error}</Alert>}
      {
        storage && storage.status !== 'Finalizada' && storage.status !== 'Anulada' && (
          <FormFooter>
            <SaleFormActionBtn
              disabled={submit}
              onClick={handleSubmit}
            >
              {submit ? <Spin isCenter /> : receipt ? 'Actualizar ' : 'Crear'}
            </SaleFormActionBtn>
            {
              receipt && (
                <SaleFormActionBtn
                  onClick={handleFacture}
                  disabled={submit}
                >
                  {submit ? <Spin isCenter /> : 'Emitir'}
                </SaleFormActionBtn>
              )
            }
          </FormFooter>
        )
      }
      {
        storage.status === 'Finalizada' && (
          <FormFooter>
            {
              (receipt.isFacture || receipt.isTicket) && (
                <SaleFormActionBtn
                  onClick={handleSend}
                >
                  {submit ? <Spin isCenter /> : 'Reenviar'}
                </SaleFormActionBtn>
              )
            }
          </FormFooter>
        )
      }
    </>
  )
}
