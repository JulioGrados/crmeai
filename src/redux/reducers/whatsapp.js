import {
  listWhatsapps,
  createWhatsapp,
  detailWhatsapp,
  updateWhatsapp,
  removeWhatsapp
} from 'utils/api/whatsapps'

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

const LOADING_GET_WHATSAPPS = 'LOADING_GET_WHATSAPPS'
const SUCCESS_GET_WHATSAPPS = 'SUCCESS_GET_WHATSAPPS'
const ERROR_GET_WHATSAPPS = 'ERROR_GET_WHATSAPPS'

const LOADING_ADD_WHATSAPP = 'LOADING_ADD_WHATSAPP'
const SUCCESS_ADD_WHATSAPP = 'SUCCESS_ADD_WHATSAPP'
const ERROR_ADD_WHATSAPP = 'ERROR_ADD_WHATSAPP'

const LOADING_GET_WHATSAPP = 'LOADING_GET_WHATSAPP'
const SUCCESS_GET_WHATSAPP = 'SUCCESS_GET_WHATSAPP'
const ERROR_GET_WHATSAPP = 'ERROR_GET_WHATSAPP'

const LOADING_EDIT_WHATSAPP = 'LOADING_EDIT_WHATSAPP'
const SUCCESS_EDIT_WHATSAPP = 'SUCCESS_EDIT_WHATSAPP'
const ERROR_EDIT_WHATSAPP = 'ERROR_EDIT_WHATSAPP'

const LOADING_DELETE_WHATSAPP = 'LOADING_DELETE_WHATSAPP'
const SUCCESS_DELETE_WHATSAPP = 'SUCCESS_DELETE_WHATSAPP'
const ERROR_DELETE_WHATSAPP = 'ERROR_DELETE_WHATSAPP'

const RELOAD_STATE = 'RELOAD_STATE'

const addWhatsappsUser = (userId, whatsapps, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list[index].whatsapps = whatsapps
  } else {
    list.push({ user: userId, whatsapps })
  }
  return list
}

const addWhatsappUser = (userId, whatsapp, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list[index].whatsapps.unshift(whatsapp)
  } else {
    list.push({ user: userId, whatsapps: [whatsapp] })
  }
  return list.slice()
}

const editWhatsappUser = (userId, whatsapp, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    const indexWhatsapp = list[index].whatsapps.findIndex(
      item => item._id === whatsapp._id
    )
    if (indexWhatsapp !== -1) {
      list[index].whatsapps[indexWhatsapp] = whatsapp
    }
  }
  return list.slice()
}

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_WHATSAPPS: {
      return loadingReducer(state)
    }
    case ERROR_GET_WHATSAPPS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_WHATSAPPS: {
      return successReducer(state, {
        list: addWhatsappsUser(action.userId, action.payload, state.list),
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_WHATSAPP: {
      return loadingReducer(state)
    }
    case ERROR_ADD_WHATSAPP: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_WHATSAPP: {
      return successReducer(state, {
        list: addWhatsappUser(action.userId, action.payload, state.list)
      })
    }
    // DETAIL
    case LOADING_GET_WHATSAPP: {
      return loadingReducer(state)
    }
    case ERROR_GET_WHATSAPP: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_WHATSAPP: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_WHATSAPP: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_WHATSAPP: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_WHATSAPP: {
      return successReducer(state, {
        list: editWhatsappUser(action.userId, action.payload, state.list),
        current: action.payload
      })
    }
    // DELETE
    case LOADING_DELETE_WHATSAPP: {
      return loadingReducer(state)
    }
    case ERROR_DELETE_WHATSAPP: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_DELETE_WHATSAPP: {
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
export const getWhatsapps = (params, extra = {}) => {
  return {
    types: [LOADING_GET_WHATSAPPS, SUCCESS_GET_WHATSAPPS, ERROR_GET_WHATSAPPS],
    promise: () => listWhatsapps(params),
    ...extra
  }
}

export const addWhatsapp = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_WHATSAPP, SUCCESS_ADD_WHATSAPP, ERROR_ADD_WHATSAPP],
    promise: () => createWhatsapp(data),
    ...extra
  }
}

export const getWhatsapp = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_WHATSAPP, SUCCESS_GET_WHATSAPP, ERROR_GET_WHATSAPP],
    promise: () => detailWhatsapp(id, params),
    ...extra
  }
}

export const editWhatsapp = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_WHATSAPP, SUCCESS_EDIT_WHATSAPP, ERROR_EDIT_WHATSAPP],
    promise: () => updateWhatsapp(id, data),
    ...extra
  }
}

export const deleteWhatsapp = (id, extra = {}) => {
  return {
    types: [
      LOADING_DELETE_WHATSAPP,
      SUCCESS_DELETE_WHATSAPP,
      ERROR_DELETE_WHATSAPP
    ],
    promise: () => removeWhatsapp(id),
    ...extra
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}
