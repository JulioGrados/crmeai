import { useState, useEffect } from 'react'
import {
  Form,
  FormItem,
  Input,
  Spin,
  ButtonForm,
  ButtonFormWhite,
  Alert
} from '../base'

import { useLeads, useDeals, useSession } from '../../hooks'
import { EnrollCourses } from './courses'

import { SearchDNI } from '../searchDNI'

import {
  AccountTitle,
  AccountText,
  AccountSearchItem,
  AccountSearchTitle,
  AccountSearchThree,
  AccountSearchThreeItem
} from './styles'

import { FormFooter, FormBody } from '../base/form/styles'

export const AccountForm = ({ onSuccess }) => {
  const { current } = useLeads()
  const { deal, enrol, loading, error } = useDeals()
  const [students, changeStudents] = useState([])
  const { loggedUser } = useSession()
  // console.log('loggedUser', loggedUser)
  useEffect(() => {
    if (deal) {
      const students = deal.students.map(student => {
        if (!student.password) {
          student.student.password = ''
        }
        return student
      })
      changeStudents(students.slice())
    }
  }, [deal])
  const handleChange = (idx, name, value) => {
    students[idx].student && students[idx].student.ref ? students[idx].student.ref[name] = value : students[idx].student[name] = value
    students[idx].student[name] = value
    changeStudents(students.slice())
  }

  const handleSubmit = async (idx) => {
    // console.log('idx', idx)
    const item = students[idx]
    // console.log('item', item)
    const resp = await enrol({ dealId: deal._id, item, loggedUser })
    // console.log('resp', resp)
    if (resp.success) {
      const edus = resp.updatedDeal && resp.updatedDeal.students
      const enrols = resp.enrols
      const edu = edus[idx]
      let courses = edu.courses
      courses = courses.map(course => {
        enrols.forEach(element => {
          if (element && element.ref && element.ref._id === course._id) {
            course.status = 'True'
          }
        })
        return course
      })
      edu.courses = courses
      edus[idx] = edu
      changeStudents(edus)
      // onSuccess && onSuccess()
    }
  }

  const isDisabled = false
  // const isDisabled = false
  console.log('students', students)
  return (
    <div>
      <FormBody>
        {students.map((item, idx) => (
          <AccountSearchItem key={idx}>
            <AccountSearchTitle>
              {idx + 1}.-{' '}
              {'Estudiante ' +
                item.student && item.student.ref
                ? item.student.ref.firstName + ' ' + item.student.ref.lastName
                : item.student.firstName + ' ' + item.student.lastName}
            </AccountSearchTitle>
            <AccountSearchThree>
              <AccountSearchThreeItem>
                <FormItem label='Username'>
                  <Input
                    placeholder='Letras minusculas y/o números'
                    name='username'
                    required
                    disabled={isDisabled}
                    value={item.student && item.student.ref ? item.student.ref.username : item.student.username}
                    onChange={(value, name) => {
                      handleChange(idx, name, value)
                    }}
                  />
                </FormItem>
              </AccountSearchThreeItem>
              <AccountSearchThreeItem>
                <FormItem label='Email'>
                  <Input
                    disabled={isDisabled}
                    placeholder='Email'
                    name='email'
                    required
                    value={item.student && item.student.ref ? item.student.ref.email : item.student.email}
                    onChange={(value, name) => {
                      handleChange(idx, name, value)
                    }}
                  />
                </FormItem>
              </AccountSearchThreeItem>
              <AccountSearchThreeItem>
                <FormItem label='DNI'>
                  <Input
                    disabled={isDisabled}
                    placeholder='DNI'
                    name='dni'
                    required
                    value={item.student && item.student.ref ? item.student.ref.dni : item.student.dni}
                    onChange={(value, name) => {
                      handleChange(idx, name, value)
                    }}
                  />
                </FormItem>
              </AccountSearchThreeItem>
            </AccountSearchThree>
            <AccountSearchThree>
              <AccountSearchThreeItem>
                <FormItem label='Nombre Completo'>
                  <Input
                    disabled={isDisabled}
                    placeholder='Nombre Completo'
                    name='names'
                    required
                    value={
                      item.student && item.student.ref
                        ? item.student.ref.firstName + ' ' + item.student.ref.lastName
                        : item.student.firstName + ' ' + item.student.lastName
                    }
                    onChange={(value, name) => {
                      handleChange(idx, name, value)
                    }}
                  />
                </FormItem>
              </AccountSearchThreeItem>
              <AccountSearchThreeItem>
                <FormItem label='Nombres'>
                  <Input
                    disabled={isDisabled}
                    placeholder='Nombres'
                    name='firstName'
                    required
                    value={item.student && item.student.ref ? item.student.ref.firstName : item.student.firstName}
                    onChange={(value, name) => {
                      handleChange(idx, name, value)
                    }}
                  />
                </FormItem>
              </AccountSearchThreeItem>
              <AccountSearchThreeItem>
                <FormItem label='Apellidos'>
                  <Input
                    disabled={isDisabled}
                    placeholder='Apellidos'
                    name='lastName'
                    required
                    value={item.student && item.student.ref ? item.student.ref.lastName : item.student.lastName}
                    onChange={(value, name) => {
                      handleChange(idx, name, value)
                    }}
                  />
                </FormItem>
              </AccountSearchThreeItem>
            </AccountSearchThree>

            <FormItem label='Agregar Cursos'>
              <EnrollCourses
                student={item.student.ref}
                courses={item.courses}
                onChange={(value, name) => {
                  handleChange(idx, name, value)
                }}
              />
            </FormItem>
            <FormFooter>
              <ButtonForm onClick={() => handleSubmit(idx)}>
                {loading && <Spin isCenter={false} />}{' '}
                Matricula [ {idx + 1} ]
              </ButtonForm>
            </FormFooter>
          </AccountSearchItem>
        ))}

        {error && <Alert type='error'>{error}</Alert>}
      </FormBody>
      {/* <FormFooter>
        <ButtonFormWhite
          disabled={loading}
          onClick={onSuccess && onSuccess}
          type='button'
        >
          Cancelar
        </ButtonFormWhite>
        <ButtonForm disabled={loading} type='submit'>
          {loading && <Spin isCenter={false} />}{' '}
          {current.moodleId ? 'Actualizar' : 'Agregar'}
        </ButtonForm>
      </FormFooter> */}
    </div>
  )
}
