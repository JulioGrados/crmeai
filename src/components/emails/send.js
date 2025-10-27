import { useState } from 'react'

import { TemplatesTable } from '../templates/table'
import { SendForm } from '../templates/sendForm'
import { PreviewTemplate } from '../templates/preview'
import { useDeals, useEmail, useLeads } from '../../hooks'
import { replaceContent } from 'utils/functions/transform'

import { FormBody } from '../base/form/styles'

export const SendEmail = ({ onSuccess, email }) => {
  const [template, setTemplate] = useState(null)
  const { user } = useLeads()
  const { deal } = useDeals()
  const { create, loading, error } = useEmail(user._id)
  const [disabled, setDisabled] = useState(false)

  const handleAddEmail = async (data, callback) => {
    setDisabled(true)
    const { template, content, preheader, from, sender } = data
    // console.log('deal', template)
    data.from = from || template.from
    data.sender = sender || template.sender
    data.to = template.linked.email
    data.deal = deal && { ...deal }
    data.preheader =
      preheader ||
      replaceContent({
        text: template.preheader,
        template,
        ...template
      })

    data.content =
      content ||
      replaceContent({
        text: template.content,
        template,
        ...template
      })
    // console.log('data', data)
    const resp = await create(data, callback)
    if (resp.success) {
      callback && callback()
      onSuccess && onSuccess()
      setDisabled(false)
    } else {
      setDisabled(false)
    }
  }

  if (email) {
    return <PreviewTemplate {...email} type='Email' name={email.templateName} />
  }

  if (template) {
    return (
      <SendForm
        onSubmit={handleAddEmail}
        loading={loading}
        error={error}
        onCancel={setTemplate}
        template={template}
        email={email}
        type='Email'
        disabled={disabled}
      />
    )
  } else {
    return (
      <FormBody>
        <TemplatesTable
          type='Email'
          onSend={handleAddEmail}
          onSelect={setTemplate}
        />
      </FormBody>
    )
  }
}
