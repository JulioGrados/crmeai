import moment from 'moment'
import { Input, FormItem } from '../base'

import {
  OrderItem,
  OrderItemTitle,
  OrderItemCol4,
  OrdenItemList
} from './styles'

import { SelectAssessor } from '../assessor/selectAssessor'
import { SelectStudent } from './selectStudent'
import { useState } from 'react'
import { SelectCourse } from './selectCourse'

export const OrderForm = ({ order, students, onChange, disabled }) => {
  const { amount = 0, chargeDate, assigned } = order
  const [courses, setCourses] = useState([])
  const [empty, setEmpty] = useState(false)
  const handleChange = (value, name) => {
    order[name] = value
    onChange(order)
  }

  const handleStundent = select => {
    order.student = {
      names: select.label,
      email: select.value,
      ref: select.ref
    }

    const user = students.find(student => (student.student && student.student.ref === select.ref))
    user && setCourses(user.courses)
    setEmpty(true)
    onChange(order)
  }

  const handleCourse = select => {
    // console.log('select', select)
    order.course = {
      name: select.label,
      price: select.price,
      agreement: select.agreement,
      ref: select.ref
    }
    setEmpty(false)
    onChange(order)
  }

  const student = order && order.student && order.student.ref ? order.student.ref : order.student
  // console.log('student', student)
  return (
    <OrderItem>
      <OrderItemTitle>Datos de la Orden:</OrderItemTitle>
      <OrdenItemList>
        <OrderItemCol4>
          <FormItem label='Usuario'>
            <SelectStudent
              onSelect={handleStundent}
              value={student}
              items={students}
              required
            />
          </FormItem>
        </OrderItemCol4>
        <OrderItemCol4>
          <FormItem label='Curso'>
            <SelectCourse
              empty={empty}
              onChange={handleCourse}
              items={courses}
              required
            />
          </FormItem>
        </OrderItemCol4>
        <OrderItemCol4>
          <FormItem label='Monto'>
            <Input
              disabled={disabled}
              name='amount'
              type='number'
              plaholder='Monto'
              value={amount}
              onChange={handleChange}
              required
            />
          </FormItem>
        </OrderItemCol4>
        <OrderItemCol4>
          <FormItem label='Asesor'>
            <SelectAssessor
              disabled={disabled}
              name='assigned'
              assessor={assigned}
              onChange={handleChange}
            />
          </FormItem>
        </OrderItemCol4>
      </OrdenItemList>
    </OrderItem>
  )
}
