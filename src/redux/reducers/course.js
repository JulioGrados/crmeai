import { listCourses } from 'utils/api/courses'

import {
  errorReducer,
  loadingReducer,
  successReducer
} from 'utils/functions/reducers'

// const
const initialValue = {
  list: [],
  temp: [],
  loading: false
}

const LOADING_GET_COURSES = 'LOADING_GET_COURSES'
const SUCCESS_GET_COURSES = 'SUCCESS_GET_COURSES'
const ERROR_GET_COURSES = 'ERROR_GET_COURSES'

const LOADING_SEARCH_COURSES = 'LOADING_SEARCH_COURSES'
const SUCCESS_SEARCH_COURSES = 'SUCCESS_SEARCH_COURSES'
const ERROR_SEARCH_COURSES = 'ERROR_SEARCH_COURSES'

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_COURSES: {
      return loadingReducer(state)
    }
    case ERROR_GET_COURSES: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_COURSES: {
      return successReducer(state, {
        list: action.payload,
        loaded: true
      })
    }
    // SEARCH
    case LOADING_SEARCH_COURSES: {
      return loadingReducer(state)
    }
    case ERROR_SEARCH_COURSES: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_SEARCH_COURSES: {
      return successReducer(state, {
        temp: action.payload
      })
    }
    default:
      return state
  }
}

// actions
export const getCourses = (params, extra = {}) => {
  return {
    types: [LOADING_GET_COURSES, SUCCESS_GET_COURSES, ERROR_GET_COURSES],
    promise: () => listCourses(params),
    ...extra
  }
}

export const searchCourse = (params, extra = {}) => {
  return {
    types: [
      LOADING_SEARCH_COURSES,
      SUCCESS_SEARCH_COURSES,
      ERROR_SEARCH_COURSES
    ],
    promise: () => listCourses(params),
    ...extra
  }
}
