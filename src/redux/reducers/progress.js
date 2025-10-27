import { listProgresses } from 'utils/api/progresses'
import {
  errorReducer,
  loadingReducer,
  successReducer
} from 'utils/functions/reducers'

// const
const initialValue = {
  list: [],
  loading: false
}

const LOADING_GET_PROGRESSES = 'LOADING_GET_PROGRESSES'
const SUCCESS_GET_PROGRESSES = 'SUCCESS_GET_PROGRESSES'
const ERROR_GET_PROGRESSES = 'ERROR_GET_PROGRESSES'

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_PROGRESSES: {
      return loadingReducer(state)
    }
    case ERROR_GET_PROGRESSES: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_PROGRESSES: {
      return successReducer(state, {
        list: action.payload,
        loaded: true
      })
    }
    default:
      return state
  }
}

// actions
export const getProgresses = (params, extra = {}) => {
  return {
    types: [
      LOADING_GET_PROGRESSES,
      SUCCESS_GET_PROGRESSES,
      ERROR_GET_PROGRESSES
    ],
    promise: () => listProgresses(params),
    ...extra
  }
}
