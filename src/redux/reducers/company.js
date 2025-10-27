import {
  listCompanies,
  createCompany,
  detailCompany,
  updateCompany,
  removeCompany
} from 'utils/api/companies'

import { reducers } from 'utils'

const {
  errorReducer,
  cleanReducer,
  loadingReducer,
  successReducer,
  updateItem,
  removeItem
} = reducers

// const
const initialValue = {
  list: [],
  current: null,
  loading: false,
  loaded: false,
  error: ''
}

const LOADING_GET_COMPANIES = 'LOADING_GET_COMPANIES'
const SUCCESS_GET_COMPANIES = 'SUCCESS_GET_COMPANIES'
const ERROR_GET_COMPANIES = 'ERROR_GET_COMPANIES'

const LOADING_ADD_COMPANY = 'LOADING_ADD_COMPANY'
const SUCCESS_ADD_COMPANY = 'SUCCESS_ADD_COMPANY'
const ERROR_ADD_COMPANY = 'ERROR_ADD_COMPANY'

const LOADING_GET_COMPANY = 'LOADING_GET_COMPANY'
const SUCCESS_GET_COMPANY = 'SUCCESS_GET_COMPANY'
const ERROR_GET_COMPANY = 'ERROR_GET_COMPANY'

const LOADING_EDIT_COMPANY = 'LOADING_EDIT_COMPANY'
const SUCCESS_EDIT_COMPANY = 'SUCCESS_EDIT_COMPANY'
const ERROR_EDIT_COMPANY = 'ERROR_EDIT_COMPANY'

const LOADING_DELETE_COMPANY = 'LOADING_DELETE_COMPANY'
const SUCCESS_DELETE_COMPANY = 'SUCCESS_DELETE_COMPANY'
const ERROR_DELETE_COMPANY = 'ERROR_DELETE_COMPANY'

const RELOAD_STATE = 'RELOAD_STATE'

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_COMPANIES: {
      return loadingReducer(state)
    }
    case ERROR_GET_COMPANIES: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_COMPANIES: {
      return successReducer(state, {
        list: action.payload,
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_COMPANY: {
      return loadingReducer(state)
    }
    case ERROR_ADD_COMPANY: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_COMPANY: {
      return successReducer(state, {
        list: state.loaded ? [action.payload, ...state.list] : []
      })
    }
    // DETAIL
    case LOADING_GET_COMPANY: {
      return loadingReducer(state)
    }
    case ERROR_GET_COMPANY: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_COMPANY: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_COMPANY: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_COMPANY: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_COMPANY: {
      return successReducer(state, {
        list: updateItem(state.list, action.payload),
        current: action.payload
      })
    }
    // DELETE
    case LOADING_DELETE_COMPANY: {
      return loadingReducer(state)
    }
    case ERROR_DELETE_COMPANY: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_DELETE_COMPANY: {
      return successReducer(state, {
        list: removeItem(state.list, action.payload)
      })
    }
    // CLEAN
    case RELOAD_STATE: {
      return cleanReducer(state)
    }
    default:
      return state
  }
}

// actions
export const getCompanies = (params, extra = {}) => {
  return {
    types: [LOADING_GET_COMPANIES, SUCCESS_GET_COMPANIES, ERROR_GET_COMPANIES],
    promise: () => listCompanies(params),
    ...extra
  }
}

export const addCompany = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_COMPANY, SUCCESS_ADD_COMPANY, ERROR_ADD_COMPANY],
    promise: () => createCompany(data),
    ...extra
  }
}

export const getCompany = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_COMPANY, SUCCESS_GET_COMPANY, ERROR_GET_COMPANY],
    promise: () => detailCompany(id, params),
    ...extra
  }
}

export const editCompany = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_COMPANY, SUCCESS_EDIT_COMPANY, ERROR_EDIT_COMPANY],
    promise: () => updateCompany(id, data),
    ...extra
  }
}

export const deleteCompany = (id, extra = {}) => {
  return {
    types: [
      LOADING_DELETE_COMPANY,
      SUCCESS_DELETE_COMPANY,
      ERROR_DELETE_COMPANY
    ],
    promise: () => removeCompany(id),
    ...extra
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}
