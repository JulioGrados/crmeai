import { useState } from 'react'

import { TemplatesTable } from '../templates/table'
import { SendForm } from '../templates/sendForm'
import { PreviewTemplate } from '../templates/preview'
import { useWhatsapp, useSession, useLeads } from '../../hooks'
import { replaceContent, stripHtmlTags } from 'utils/functions/transform'

import { FormBody } from '../base/form/styles'

import copy from 'copy-to-clipboard'

export const SendWhatsApp = ({ onSuccess, whatsapp }) => {
  const [template, setTemplate] = useState(null)
  const { user } = useLeads()
  const { loggedUser } = useSession()
  const { create, loading, error } = useWhatsapp(user._id)

  const handleAddWhatsapp = async (data, callback) => {
    data.assigned = {
      username: loggedUser.username,
      ref: loggedUser._id
    }
    data.linked = {
      names: user.names ? user.names : user.firstName + ' ' + user.lastName,
      ref: user._id
    }
    data.content =
      data.content ||
      replaceContent({
        text: data.template.content,
        template: data.template,
        ...data.template
      })

    copy(stripHtmlTags(data.content))
    const resp = await create(data, callback)

    if (resp.success) {
      callback && callback()
      onSuccess && onSuccess()
    }
  }

  if (whatsapp) {
    return (
      <PreviewTemplate
        type='WhatsApp'
        {...whatsapp}
        name={whatsapp.templateName}
      />
    )
  }

  if (template) {
    return (
      <SendForm
        onSubmit={handleAddWhatsapp}
        loading={loading}
        error={error}
        onCancel={setTemplate}
        template={template}
        whatsapp={whatsapp}
        type='WhatsApp'
      />
    )
  } else {
    return (
      <FormBody>
        <TemplatesTable
          type='WhatsApp'
          onSend={handleAddWhatsapp}
          onSelect={setTemplate}
        />
      </FormBody>
    )
  }
}
