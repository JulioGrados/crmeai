import { useTemplates } from '../../hooks'
import { TemplateForm } from '../../components/templates/templateForm'
import { useRouter } from 'next/router'

export const TemplateAdd = ({ type, onSuccess }) => {
  const router = useRouter()
  const { loading, error, create } = useTemplates(type)

  const handleSubmit = async (data, redirect, callback) => {
    const resp = await create(data)
    if (resp.success) {
      onSuccess && onSuccess()
      callback && callback()
      if (redirect) {
        router.push(`/${type.toLowerCase()}s`)
      }
    }
  }

  return (
    <>
      <TemplateForm
        onSubmit={handleSubmit}
        error={error}
        loading={loading}
        type={type}
      />
    </>
  )
}
