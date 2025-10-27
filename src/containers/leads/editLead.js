import { LeadForm } from '../../components'
import { useLeads } from '../../hooks'
import { dataToPayload } from 'utils/functions/user'
import { Alert } from '../../components/base'

export const EditLead = ({ onSuccess }) => {
  const { update, current, loading, error, reload } = useLeads()

  const handleEdit = async (data, callback) => {
    const dataUser = dataToPayload(data)
    const resp = await update(current._id, dataUser)

    if (resp.success) {
      reload()
      callback && callback()
      onSuccess && onSuccess()
    }
  }

  if (!current) {
    return <Alert type='error'>El usuario no se encontro</Alert>
  }

  return (
    <LeadForm
      loading={loading}
      error={error}
      onSubmit={handleEdit}
      user={current}
    />
  )
}
