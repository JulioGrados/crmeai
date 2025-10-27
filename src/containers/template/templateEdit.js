import { useTemplates } from '../../hooks'
import { TemplateForm } from '../../components/templates/templateForm'
import { useRouter } from 'next/router'

export const TemplateEdit = ({ type, onSuccess, template }) => {
  const router = useRouter()
  const { loading, error, update } = useTemplates(type)

  const handleSubmit = async (data, redirect, callback) => {
    const resp = await update(template._id, data)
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
        template={template}
        onSubmit={handleSubmit}
        error={error}
        loading={loading}
        type={type}
      />
    </>
  )
}
