import moment from 'moment'
import { useEffect } from 'react'
import { TableInputDate } from './styles'

export const TableDate = ({ list, onChange, course, template }) => {
  const handleChange = (template, date) => {
    const newCourse = {
      ...template.course,
      published: moment(date).format('YYYY-MM-DD'),
      startCourse: moment(date).format('YYYY-MM-DD')
    }

    const index = list.findIndex(item => item._id === template._id)
    if (index !== -1) {
      list[index].course = newCourse
    }
    onChange(JSON.parse(JSON.stringify(list)))
  }

  useEffect(() => {
    const newCourse = {
      ...template.course,
      published: moment(new Date()).format('YYYY-MM-DD'),
      startCourse: moment(new Date()).format('YYYY-MM-DD')
    }

    const index = list.findIndex(item => item._id === template._id)
    if (index !== -1) {
      list[index].course = newCourse
    }
    onChange(JSON.parse(JSON.stringify(list)))
  }, [])

  const render = (
    <TableInputDate
      type='date'
      value={course && course.published}
      onChange={date => handleChange(template, date)}
    />
  )

  return render
}
