import { useDeals } from '../../hooks'
import { payloadToData } from 'utils/functions/course'

import moment from 'moment'
import { SelectCourse } from './course'
import { useEffect } from 'react'

export const TableCourse = ({ list, onChange, course, template }) => {
  const { deal } = useDeals()
  const coursesTotal = []
  deal.students.forEach(student => {
    student.courses.forEach(course => {
      coursesTotal.push(course)
    })
  })

  const courses = coursesTotal.reduce((acc, current) => {
    const x = acc.find(item => item.name === current.name)
    if (!x) {
      return acc.concat([current])
    } else {
      return acc
    }
  }, [])

  deal.courses = courses
  course = courses[0]
  useEffect(() => {
    const initialCourse = course
    if (initialCourse) {
      handleChange(template, initialCourse)
    }
  }, [])

  const handleChange = (template, course) => {
    const newCourse = {
      ...payloadToData(course.ref),
      published: moment(course.ref.published).format('YYYY-MM-DD'),
      startCourse: moment(course.ref.published).format('LL')
    }

    const index = list.findIndex(item => item._id === template._id)
    if (index !== -1) {
      list[index].course = newCourse
    }
    onChange(JSON.parse(JSON.stringify(list)))
  }

  const render = (
    <SelectCourse
      courses={courses}
      course={course}
      onChange={courseSelect => handleChange(template, courseSelect)}
    />
  )

  return render
}
