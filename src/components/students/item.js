import { useState, useEffect } from 'react'
import { StudentInfoBodyUser, StudentInfoBodyUserEdit } from './styles'

import { StudentItemInfo } from './info'
import { StudentItemDetail } from './itemDetail'

export const StudentItem = student => {
  const [showEdit, changeShow] = useState(false)
  const toggleShow = () => changeShow(!showEdit)

  const handleCancel = () => {
    if (!student.student.firstName) {
      student.onDelete(student.id)
    }
    toggleShow()
  }

  const handleDelete = () => {
    student.onDelete(student.id)
    toggleShow()
  }

  useEffect(() => {
    if (!student.student.firstName) {
      changeShow(true)
    }
  }, [student])

  return (
    <StudentInfoBodyUser>
      {!showEdit && (
        <>
          <StudentItemInfo {...student} />
          <StudentInfoBodyUserEdit onClick={toggleShow}>
            Editar
          </StudentInfoBodyUserEdit>
        </>
      )}
      {showEdit && (
        <StudentItemDetail
          {...student}
          onCancel={handleCancel}
          onDelete={handleDelete}
        />
      )}
    </StudentInfoBodyUser>
  )
}
