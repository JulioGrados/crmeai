import {
  listEnrols,
  createEnrol,
  detailEnrol,
  updateEnrol,
  removeEnrol
} from 'utils/api/enrols'

import {
  errorReducer,
  cleanReducer,
  loadingReducer,
  successReducer,
  removeItem
} from 'utils/functions/reducers'

// const
const initialValue = {
  list: [],
  current: null,
  loading: false,
  loaded: false,
  error: ''
}

const LOADING_GET_ENROLS = 'LOADING_GET_ENROLS'
const SUCCESS_GET_ENROLS = 'SUCCESS_GET_ENROLS'
const ERROR_GET_ENROLS = 'ERROR_GET_ENROLS'

const LOADING_ADD_ENROL = 'LOADING_ADD_ENROL'
const SUCCESS_ADD_ENROL = 'SUCCESS_ADD_ENROL'
const ERROR_ADD_ENROL = 'ERROR_ADD_ENROL'

const LOADING_GET_ENROL = 'LOADING_GET_ENROL'
const SUCCESS_GET_ENROL = 'SUCCESS_GET_ENROL'
const ERROR_GET_ENROL = 'ERROR_GET_ENROL'

const LOADING_EDIT_ENROL = 'LOADING_EDIT_ENROL'
const SUCCESS_EDIT_ENROL = 'SUCCESS_EDIT_ENROL'
const ERROR_EDIT_ENROL = 'ERROR_EDIT_ENROL'

const LOADING_DELETE_ENROL = 'LOADING_DELETE_ENROL'
const SUCCESS_DELETE_ENROL = 'SUCCESS_DELETE_ENROL'
const ERROR_DELETE_ENROL = 'ERROR_DELETE_ENROL'

const RELOAD_STATE = 'RELOAD_STATE'
const RELOAD_LIST_ENROL = 'RELOAD_LIST_ENROL'

const addEnrolsUser = (userId, enrols, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list[index].enrols = enrols
  } else {
    list.push({ user: userId, enrols })
  }
  return list
}

const editEnrolUser = (userId, enrol, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    const indexEnrol = list[index].enrols.findIndex(
      item => item._id === enrol._id
    )
    if (indexEnrol !== -1) {
      list[index].enrols[indexEnrol] = enrol
    } else {
      list[index].enrols.unshift(enrol)
    }
  }
  return list.slice()
}

const editListUser = (userId, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list.splice(index, 1)
  }
  return list
}

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_ENROLS: {
      return loadingReducer(state)
    }
    case ERROR_GET_ENROLS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_ENROLS: {
      return successReducer(state, {
        list: addEnrolsUser(action.userId, action.payload, state.list),
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_ENROL: {
      return loadingReducer(state)
    }
    case ERROR_ADD_ENROL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_ENROL: {
      return successReducer(state, {
        list: state.list
      })
    }
    // DETAIL
    case LOADING_GET_ENROL: {
      return loadingReducer(state)
    }
    case ERROR_GET_ENROL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_ENROL: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_ENROL: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_ENROL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_ENROL: {
      return successReducer(state, {
        list: editEnrolUser(action.userId, action.payload, state.list),
        current: action.payload
      })
    }
    // DELETE
    case LOADING_DELETE_ENROL: {
      return loadingReducer(state)
    }
    case ERROR_DELETE_ENROL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_DELETE_ENROL: {
      return successReducer(state, {
        list: removeItem(state.list, action.payload)
      })
    }
    // RELOAD LIST
    case RELOAD_LIST_ENROL: {
      return successReducer(state, {
        list: editListUser(action.userId, state.list)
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
export const getEnrols = (params, extra = {}) => {
  return {
    types: [LOADING_GET_ENROLS, SUCCESS_GET_ENROLS, ERROR_GET_ENROLS],
    promise: () => listEnrols(params),
    ...extra
  }
}

export const addEnrol = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_ENROL, SUCCESS_ADD_ENROL, ERROR_ADD_ENROL],
    promise: () => createEnrol(data),
    ...extra
  }
}

export const getEnrol = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_ENROL, SUCCESS_GET_ENROL, ERROR_GET_ENROL],
    promise: () => detailEnrol(id, params),
    ...extra
  }
}

export const editEnrol = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_ENROL, SUCCESS_EDIT_ENROL, ERROR_EDIT_ENROL],
    promise: () => updateEnrol(id, data),
    ...extra
  }
}

export const deleteEnrol = (id, extra = {}) => {
  return {
    types: [LOADING_DELETE_ENROL, SUCCESS_DELETE_ENROL, ERROR_DELETE_ENROL],
    promise: () => removeEnrol(id),
    ...extra
  }
}

export const addOrEditEnrol = enrol => {
  return {
    type: SUCCESS_EDIT_ENROL,
    payload: enrol,
    userId: enrol.linked.ref._id
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}

export const reloadList = user => {
  return {
    type: RELOAD_LIST_ENROL,
    userId: user
  }
}
