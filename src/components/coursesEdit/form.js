import {
  Input,
  Form,
  FormItem,
  ButtonForm,
  ButtonFormWhite,
  ButtonFormIcon
} from '../base'
import { useState, useEffect } from 'react'
import { SelectCourse } from './selectCourse'
import { SelectAgreement } from './selectAgrement'

import {
  LeadInfoBodyItem,
  LeadInfoBodyCourseEditBox,
  LeadInfoBodyItemText,
  LeadInfoBodyItemTitle
} from '../leadEdit/styles'

import {
  StudentInfoBtns,
  StudentInfoBtnItemDelete,
  StudentInfoBtnItemCancel,
  StudentInfoBtnItemSave
} from '../students/styles'

import { useDeals } from '../../hooks'
import { SelectModality } from './selectModality'

export const LeadCourseForm = ({
  id,
  course,
  onCancel,
  onChange,
  onDelete,
  isCourseStudent
}) => {
  const { deal } = useDeals()

  const [currency, setCurrency] = useState({})
  const [price, setPrice] = useState(0)
  const [currentCourse, changeCourse] = useState({ ...course })

  useEffect(() => {
    changeCourse(course)
  }, [course])

  useEffect(() => {
    if (course && course.price) {
      setPrice(course.price)
    }
  }, [course])

  const handleChangeCourse = course => {
    const newCourse = {
      ...course,
      ref: course
    }
    if (newCourse && newCourse.coins && currency) {
      const data = newCourse.coins.find(item => item.code === currency.code)
      newCourse.price = data.price
      data && setPrice(data.price)
    }
    changeCourse(newCourse)
  }

  useEffect(() => {
    if (deal && deal.money) {
      setCurrency(deal.money)
    }
  }, [deal])

  const handleChange = (value, name) => {
    if (name === 'price') {
      setPrice(value)
    }
    currentCourse[name] = value
    // console.log('currentCourse', currentCourse)
    changeCourse({ ...currentCourse })
  }

  const handleSubmit = () => {
    onChange(id, currentCourse)
  }

  // console.log(course)

  const { agreement } = currentCourse

  return (
    <LeadInfoBodyItem>
      <LeadInfoBodyCourseEditBox>
        {isCourseStudent &&
          (course.name
            ? (
            <LeadInfoBodyItemTitle>
              {id + 1 + '.- ' + course.name}
            </LeadInfoBodyItemTitle>
              )
            : (
            <LeadInfoBodyItemTitle>
              {id + 1 + '.- Agregar curso'}
            </LeadInfoBodyItemTitle>
              ))}
        <FormItem label='Nombre' isInfoLead>
          <LeadInfoBodyItemText>
            <SelectCourse
              course={currentCourse}
              onChange={handleChangeCourse}
            />
          </LeadInfoBodyItemText>
        </FormItem>

        <FormItem label='Precio' isInfoLead>
          <LeadInfoBodyItemText>
            <Input
              placeholder='Price'
              name='price'
              type='number'
              required
              value={price}
              onChange={handleChange}
            />
          </LeadInfoBodyItemText>
        </FormItem>

        <FormItem label='Certificado' isInfoLead>
          <LeadInfoBodyItemText>
            <SelectAgreement
              agreement={agreement}
              name='agreement'
              onChange={handleChange}
            />
          </LeadInfoBodyItemText>
        </FormItem>

        <FormItem label='Modalidad' isInfoLead>
          <LeadInfoBodyItemText>
            <SelectModality
              value={course.modality}
              name='modality'
              onChange={value => handleChange(value.label, 'modality')}
            />
          </LeadInfoBodyItemText>
        </FormItem>

        <StudentInfoBtns>
          <StudentInfoBtnItemDelete onClick={() => onDelete(id)} type='button'>
            Eliminar
          </StudentInfoBtnItemDelete>
          <StudentInfoBtnItemCancel onClick={onCancel} type='button'>
            Cancelar
          </StudentInfoBtnItemCancel>
          <StudentInfoBtnItemSave type='button' onClick={handleSubmit}>
            Guardar
          </StudentInfoBtnItemSave>
        </StudentInfoBtns>
      </LeadInfoBodyCourseEditBox>
    </LeadInfoBodyItem>
  )
}
