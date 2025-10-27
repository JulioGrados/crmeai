import { useSends } from '../../../hooks'
import { TemplateSend } from '../../../components/templates/templateSend'
import { useRouter } from 'next/router'

export const SendForm = ({ onSuccess, to, su, body }) => {
  const router = useRouter()
  const { loading, error, create } = useSends()

  const handleSubmit = async (data, redirect, callback) => {
    const resp = await create(data)

    if (resp.success) {
      onSuccess && onSuccess()
      callback && callback()
      if (redirect) {
        router.push('/envios')
      }
    }
  }

  return (
    <>
      <TemplateSend
        onSubmit={handleSubmit}
        error={error}
        loading={loading}
        to={to}
        su={su}
        body={body}
      />
    </>
  )
}
