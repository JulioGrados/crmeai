import { useDeals } from '../../hooks'
import { payloadToData } from 'utils/functions/user'

import { SelectUser } from './user'
import { useEffect } from 'react'

export const TableUser = ({ list, onChange, user, template }) => {
  const { deal } = useDeals()
  const usersTotal = []

  usersTotal.push(deal.client)
  deal.students.forEach(student => {
    usersTotal.push(student.student)
  })
  const users = usersTotal.reduce((acc, current) => {
    const x = acc.find(
      item => item.mobile === current.mobile || item.email === current.email
    )
    if (!x) {
      return acc.concat([current])
    } else {
      return acc
    }
  }, [])

  deal.users = users
  user = users[0]

  useEffect(() => {
    const initialUser = user
    if (initialUser) {
      handleChange(template, initialUser)
    }
  }, [])

  const handleChange = (template, user) => {
    const newUser = {
      ...payloadToData(user)
    }

    const index = list.findIndex(item => item._id === template._id)
    if (index !== -1) {
      list[index].user = newUser
    }
    onChange(JSON.parse(JSON.stringify(list)))
  }

  const render = (
    <SelectUser
      users={users}
      user={user}
      onChange={userSelect => handleChange(template, userSelect)}
    />
  )

  return render
}
