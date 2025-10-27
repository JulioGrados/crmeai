import { useEffect } from 'react'
import { Form, Spin, Alert, ButtonForm, ButtonFormWhite } from '../base'
import { useStorage, useLeads, useDeals } from '../../hooks'
import { dataToPayload } from 'utils/functions/user'
import { FieldsUser } from './fields'
import { LeadInfoBody, LeadButtons } from './styles'

export const LeadEditForm = ({ user, onSuccess }) => {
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

  const handleSelect = country => {
    setItems({
      country: country.name,
      mobileCode: country.callingCode
    })
  }

  const handleDocument = document => {
    setItem('document', document.value)
  }

  const handleSubmit = async () => {
    const dataUser = dataToPayload(storage)
    dataUser.firstName = dataUser.firstName ? dataUser.firstName.replace(/^\s*|\s*$/g, '') : ''
    dataUser.lastName = dataUser.lastName ? dataUser.lastName.replace(/^\s*|\s*$/g, '') : ''
    if (dataUser.dni) {
      dataUser.dni = dataUser.dni.replace(/ /g, '')
    }
    if (dataUser.email) {
      dataUser.email = dataUser.email.replace(/ /g, '')
    }

    if (!user) {
      const resp = await create(dataUser)
      if (resp.success) {
        reload()
        cleanStorage()
        onSuccess && onSuccess()
      }
    } else {
      const resp = await update(user._id, dataUser)
      const index = deal.students.findIndex(
        item => item.student.ref && item.student.ref._id.toString() === user._id.toString()
      )

      if (index !== -1) {
        const respUpdate = await dealFunc.update(deal._id, {
          students: deal.students
        })
      }

      if (resp.success) {
        setCurrent(resp)
        reload()
        onSuccess && onSuccess()
      }
    }
  }

  return (
    <LeadInfoBody>
      <Form onSubmit={handleSubmit}>
        <FieldsUser storage={storage} onChange={handleChange} onSelect={handleSelect} onDocument={handleDocument} />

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
