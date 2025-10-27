import { IconUserLine, IconPencil } from '../icons'
import { LeadEditInfo } from '../leadEdit/info'
import { StudentForm } from './studentForm'
import { useState, useEffect } from 'react'

import {
  StudentInfoHeader,
  StudentInfoHeaderName,
  StudentInfoHeaderNameText,
  StudentInfoHeaderEdit
} from './styles'

export const StudentInfo = ({ student }) => {
  const [showEdit, changeShow] = useState()

  useEffect(() => {
    if (!student.firstName) {
      changeShow(true)
    }
  }, [student])

  const handleShowEdit = () => changeShow(true)
  const handleSuccess = () => changeShow(false)
  // console.log('student', student)
  return (
    <div>
      <StudentInfoHeader>
        <StudentInfoHeaderName>
          <IconUserLine size='13px' />
          <StudentInfoHeaderNameText>Estudiante</StudentInfoHeaderNameText>
        </StudentInfoHeaderName>
        <StudentInfoHeaderEdit onClick={handleShowEdit}>
          <IconPencil size='13px' color='#010101' />
        </StudentInfoHeaderEdit>
      </StudentInfoHeader>
      {!showEdit && <LeadEditInfo
        firstName={student.firstName}
        lastName={student.lastName}
        email={student.email}
        document={student.document}
        dni={student.dni}
        mobile={student.mobile}
        mobileCode={student.mobileCode}
        extras = {student.extras}
        background />}
      {showEdit && (
        <StudentForm
          user={student}
          onSuccess={handleSuccess}
          background='#edf1f7'
          isStudent
        />
      )}
    </div>
  )
}
