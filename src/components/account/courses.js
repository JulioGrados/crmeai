import { Checkbox, Table } from '../base'
import { useEffect } from 'react'
import { useEnrols } from '../../hooks'

export const EnrollCourses = ({ student, courses = [], onChange }) => {
  const { enrols } = student && useEnrols(student._id)
  useEffect(() => {
    courses = courses.map(course => {
      if (course.isEnrollActive !== false) {
        course.isEnrollActive = true
      }
      return course
    })
    onChange(courses, 'courses')
  }, [courses])
  // console.log('student', student)
  // console.log('enrols', enrols)
  if (student && enrols) {
    courses = courses.map(course => {
      enrols && enrols.forEach(element => {
        if (element.course && element.course.ref && element.course.ref._id === course._id) {
          course.status = 'True'
          course.suspend = element.moodleId ? 'https://cursos.eai.edu.pe/enrol/editenrolment.php?ue=' + element.moodleId : undefined
        }
      })
      return course
    })
  }

  const handleChangeActive = (course, value) => {
    const index = courses.findIndex(item => item.ref === course.ref)
    course.isEnrollActive = value
    if (course.changeActive) {
      course.changeActive = false
    } else {
      course.changeActive = true
    }
    courses[index] = course
    onChange(courses, 'courses')
  }

  const columns = [
    {
      title: 'Nombre',
      key: 'name'
    },
    {
      title: 'Estado',
      key: 'status',
      render: (status) => (
        status || 'False'
      )
    },
    {
      title: 'Suspender',
      key: 'suspend',
      render: (suspend) => (
        suspend ? <a href={suspend} target="_blank">Ir a suspender</a> : ''
      )
    },
    {
      title: 'Estado Matricula',
      key: 'isEnrollActive',
      render: (isEnrollActive, item) => (
        <Checkbox
          value={isEnrollActive}
          onChange={value => handleChangeActive(item, value)}
        />
      )
    }
  ]

  return <Table columns={columns} dataSource={courses} />
}
