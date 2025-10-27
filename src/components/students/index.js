import { useState, useEffect } from 'react'
import { IconPlus } from '../icons'
import { StudentsList } from './list'
import { useDeals } from '../../hooks'
import { StudentHeader, StudentHeaderTitle, StudentHeaderAdd } from './styles'

export const Students = () => {
  const { deal, update } = useDeals()
  const [students, changeStudents] = useState([])

  useEffect(() => {
    if (deal) {
      changeStudents(deal.students)
    }
  }, [deal])

  const handleAdd = () => {
    changeStudents([
      ...deal.students,
      {
        student: {},
        courses: []
      }
    ])
  }

  const handleDelete = id => {
    const student = students[id]
    students.splice(id, 1)
    if (student._id) {
      update(deal._id, { students })
    }
    changeStudents(students.slice())
  }

  return (
    <>
      <StudentHeader>
        <StudentHeaderTitle>Estudiantes</StudentHeaderTitle>
        <StudentHeaderAdd onClick={handleAdd}>
          <IconPlus color='#101010' size='16px' />
        </StudentHeaderAdd>
      </StudentHeader>

      <StudentsList
        students={students}
        onChange={changeStudents}
        onDelete={handleDelete}
      />
    </>
  )
}
