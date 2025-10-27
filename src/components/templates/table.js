import { useTemplates, useSession, usePipe, useDeals } from '../../hooks'
import { Spin, Table } from '../base'

import { TableBodyEvent } from '../base/table/styles'

import { useState, useEffect } from 'react'

import { TableCourse } from './tableCourse'
import { TableUser } from './tableUser'
import { TableDate } from './tableDate'
import { TableSale } from './tableSale'
import { IconPencil, IconCopy, IconSend } from '../icons'

export const TemplatesTable = ({ onSend, onSelect, type }) => {
  const { pipe } = usePipe()
  const { templates, loading } = useTemplates(type)
  const { deal } = useDeals()
  const { loggedUser } = useSession()
  const area = pipe && pipe === 'deals' ? 'sales' : pipe === 'accounting' && 'accounting'
  const templateList = templates.filter(template => template.area === area)
  templateList.forEach(template => {
    template.linked = deal && {
      ...deal.client,
      names: template.user ? template.user.firstName + ' ' + template.user.lastName : deal.client && deal.client.names ? deal.client.names : deal.client.firstName + ' ' + deal.client.lastName
    }
    template.assigned = loggedUser
  })

  const [list, setList] = useState(templateList)
  useEffect(() => setList(templateList), [templateList.length])
  const columns = [
    {
      title: 'Nombre',
      key: 'name'
    },
    {
      title: 'Curso',
      key: 'course',
      render: (course, template) => (
        <TableCourse
          course={course}
          template={template}
          list={list}
          onChange={setList}
        />
      )
    },
    {
      title: 'Participantes',
      key: 'user',
      render: (user, template) => (
        <TableUser
          user={user}
          template={template}
          list={list}
          onChange={setList}
        />
      )
    },
    {
      title: 'Fecha inicio',
      key: 'course',
      render: (course, template) => (
        <TableDate
          course={course}
          template={template}
          list={list}
          onChange={setList}
        />
      )
    },
    {
      title: 'Opción',
      key: '_id',
      render: (_id, item) => (
        <div>
          <TableBodyEvent title='Editar' onClick={() => onSelect(item)}>
            <IconPencil size='12px' color='#0077e2' />
          </TableBodyEvent>{' '}
          |{' '}
          {!(item.name === 'Speech') && <TableBodyEvent
            title='Copiar'
            onClick={() => onSend({ template: item })}
          >
            {type === 'WhatsApp'
              ? (
              <IconCopy size='12px' color='#0077e2' />
                )
              : (
              <IconSend size='12px' color='#0077e2' />
                )}
          </TableBodyEvent>}
        </div>
      )
    }
  ]

  if (pipe === 'accounting') {
    columns.splice(1, 2, {
      title: 'Venta',
      key: 'sale',
      render: (sale, template) => (
        <TableSale
          sale={sale}
          template={template}
          list={list}
          onChange={setList}
        />
      )
    })
  }

  if (loading) {
    return <Spin />
  }

  return (
    <>
      <Table columns={columns} dataSource={list} />
    </>
  )
}
