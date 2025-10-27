import moment from 'moment'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Form, FormItem, Input, Alert, Upload, Multiple } from '../base'
import { SelectAssessor } from '../assessor/selectAssessor'
import { SelectBank } from '../bank/select'
import { useVoucher, useStorage, useSession } from '../../hooks'

import {
  HeaderTemplate,
  HeaderTemplateTitle,
  HeaderTemplateActions,
  HeaderTemplateBtn,
  HeaderTemplateBtnColor,
  BodyTemplate,
  BodyTemplateTitle
} from '../templates/styles'

import { MEDIA_PATH } from 'utils/files/path'
import { SelectCurrency } from '../currency/select'

import currenciesData from 'utils/functions/currencies'
import { SelectPayment } from '../payment/select'

export const VoucherForm = ({ voucher }) => {
  const { loggedUser } = useSession()
  const router = useRouter()

  const { storage, setItem, setItems, cleanStorage } = useStorage({
    ...voucher,
    assigned: voucher
      ? voucher.assigned
      : loggedUser && {
        username: loggedUser.username,
        ref: loggedUser._id
      },
    date: moment(voucher ? voucher.date : undefined)
      .utc()
      .format('YYYY-MM-DD'),
    currency: voucher ? voucher.money ? voucher.money.code : '' : ''
  })
  const { error, create, update } = useVoucher()

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleChangeMoney = (value) => {
    const index = currenciesData.find(item => item.code === value)
    if (index) {
      setItems({
        currency: value,
        money: index
      })
    }
  }

  const handleChangeMultiple = (value, name) => {
    // setItem(name, value)
    if (storage.multipleFile) {
      storage.multipleFile = [...storage.multipleFile, value]
    } else {
      storage.multipleFile = [value]
    }
  }

  const handleSubmit = async redirect => {
    const formData = new window.FormData()
    storage.code = genetateCode()
    storage.residue = storage.amount
    // console.log('storage', storage)
    // validar codigo
    if (storage.operationNumber) {
      storage.code = storage.code.replace(/ /g, '')
      storage.operationNumber = storage.operationNumber.replace(/ /g, '')
    }
    if (storage.imageFile) {
      formData.append('image', storage.imageFile)
    }
    if (storage.multipleFile) {
      storage.multipleFile.forEach((element, index) => {
        formData.append('file' + index, element)
      })
    }

    formData.append('data', JSON.stringify(storage))
    let resp
    if (!voucher) {
      resp = await create(formData)
    } else {
      resp = await update(voucher._id, formData)
    }
    if (resp.success) {
      if (redirect) {
        router.push('/vouchers')
      }
      cleanStorage()
    }
    return resp
  }

  const { bank, operationNumber } = storage

  const genetateCode = () => {
    let code = ''
    if (bank && bank.code) {
      code += bank.code
    }
    if (operationNumber) {
      code += '-' + operationNumber
    }
    return code
  }

  return (
    <>
      <HeaderTemplate>
        <HeaderTemplateTitle>Crear Voucher</HeaderTemplateTitle>
        <HeaderTemplateActions>
          <Link href='/vouchers'>
            <HeaderTemplateBtn>Cancelar</HeaderTemplateBtn>
          </Link>
          <HeaderTemplateBtnColor
            onClick={() => handleSubmit(true)}
          >
            {voucher ? 'Editar ' : 'Crear '} Voucher
          </HeaderTemplateBtnColor>
        </HeaderTemplateActions>
      </HeaderTemplate>
      <Form>
        <BodyTemplate>
          <BodyTemplateTitle>1.- Información del Voucher</BodyTemplateTitle>
          <FormItem label='Codigo'>
            <Input
              placeholder='code'
              name='code'
              required
              value={genetateCode()}
              disabled
            />
          </FormItem>

          <FormItem label='Fecha'>
            <Input
              placeholder='Fecha'
              name='date'
              type='date'
              required
              value={storage.date}
              onChange={handleChange}
            />
          </FormItem>

          <FormItem label='Monto'>
            <Input
              type='number'
              placeholder='monto'
              name='amount'
              required
              value={storage.amount}
              onChange={handleChange}
            />
          </FormItem>

          <FormItem label='Banco'>
            <SelectBank required bank={storage.bank} onChange={handleChange} />
          </FormItem>

          <FormItem label='N° Operación'>
            <Input
              placeholder='N° Operación'
              name='operationNumber'
              required
              value={storage.operationNumber}
              onChange={handleChange}
            />
          </FormItem>

          <FormItem label='Método de pago'>
            <SelectPayment required methodName={storage.methodName} onChange={handleChange} />
          </FormItem>

          <FormItem label='Moneda'>
            <SelectCurrency required currency={storage.currency} onChange={handleChangeMoney} currencies={currenciesData} />
          </FormItem>

          <FormItem label='Agregar Imagen principal'>
            <Upload
              required
              name='imageFile'
              onChange={handleChange}
              url={MEDIA_PATH + storage.image}
            />
          </FormItem>

          <FormItem label='Agregar Imagen adicionales (no requerida)'>
            <Multiple
              name='multipleFile'
              onChange={handleChangeMultiple}
              url={MEDIA_PATH + storage.image}
            />
          </FormItem>

          <FormItem label='Asesor'>
            <SelectAssessor
              name='assigned'
              assessor={storage.assigned}
              onChange={handleChange}
            />
          </FormItem>

          {error && <Alert type='error'>{error}</Alert>}
        </BodyTemplate>
      </Form>
    </>
  )
}
