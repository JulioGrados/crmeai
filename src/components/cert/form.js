import { useEffect } from 'react'
import { Form, Spin, Alert, ButtonForm, ButtonFormWhite } from '../base'
import { useStorage, useLeads, useDeals } from '../../hooks'
import { dataToPayload } from 'utils/functions/user'
import { LeadInfoBody, LeadButtons } from '../leadEdit/styles'
import { FieldsUserCert } from './fields'

export const LeadEditFormCert = ({ user, onSuccess }) => {
  const { storage, setItem, setItems, cleanStorage, setStorage } = useStorage({})
  const { create, update, loading, error, reload, setCurrent } = useLeads()
  const { deal, ...dealFunc } = useDeals()

  useEffect(() => {
    const copyUser = JSON.parse(JSON.stringify(user))
    setStorage(copyUser)
  }, [user])

  const handleChange = (value, name) => {
    setItem(name, value)
  }

  const handleBeforename = document => {
    setItem('beforeName', document.value)
  }

  const handleSubmit = async () => {
    const dataUser = dataToPayload(storage)
    dataUser.firstNameCert = dataUser.firstNameCert ? dataUser.firstNameCert.replace(/^\s*|\s*$/g, '') : undefined
    dataUser.lastNameCert = dataUser.lastNameCert ? dataUser.lastNameCert.replace(/^\s*|\s*$/g, '') : undefined
    console.log('dataUser', dataUser)
    const resp = await update(user._id, dataUser)
    if (resp.success) {
      setCurrent(resp)
      reload()
      onSuccess && onSuccess()
    }
  }

  return (
    <LeadInfoBody>
      <Form onSubmit={handleSubmit}>
        <FieldsUserCert storage={storage} onChange={handleChange} onBeforename={handleBeforename} />

        {error && <Alert type='error'>{error}</Alert>}
        <LeadButtons>
          <ButtonFormWhite onClick={onSuccess} type='button' small>
            Cancelar
          </ButtonFormWhite>
          <ButtonForm disabled={loading} type='submit' small>
            {loading && <Spin isCenter={false} />}{' '}
            {user ? 'Guardar' : 'Agregar'}
          </ButtonForm>
        </LeadButtons>
      </Form>
    </LeadInfoBody>
  )
}
