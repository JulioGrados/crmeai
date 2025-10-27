import {
  listNotifications,
  createNotification,
  detailNotification,
  updateNotification,
  removeNotification
} from 'utils/api/notifications'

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
  temp: [],
  current: null,
  loading: false,
  loaded: false,
  error: ''
}

const LOADING_GET_NOTIS = 'LOADING_GET_NOTIS'
const SUCCESS_GET_NOTIS = 'SUCCESS_GET_NOTIS'
const ERROR_GET_NOTIS = 'ERROR_GET_NOTIS'

const LOADING_SEARCH_NOTIS = 'LOADING_SEARCH_NOTIS'
const SUCCESS_SEARCH_NOTIS = 'SUCCESS_SEARCH_NOTIS'
const ERROR_SEARCH_NOTIS = 'ERROR_SEARCH_NOTIS'

const LOADING_ADD_NOTI = 'LOADING_ADD_NOTI'
const SUCCESS_ADD_NOTI = 'SUCCESS_ADD_NOTI'
const ERROR_ADD_NOTI = 'ERROR_ADD_NOTI'

const LOADING_GET_NOTI = 'LOADING_GET_NOTI'
const SUCCESS_GET_NOTI = 'SUCCESS_GET_NOTI'
const ERROR_GET_NOTI = 'ERROR_GET_NOTI'

const LOADING_EDIT_NOTI = 'LOADING_EDIT_NOTI'
const SUCCESS_EDIT_NOTI = 'SUCCESS_EDIT_NOTI'
const ERROR_EDIT_NOTI = 'ERROR_EDIT_NOTI'

const LOADING_DELETE_NOTI = 'LOADING_DELETE_NOTI'
const SUCCESS_DELETE_NOTI = 'SUCCESS_DELETE_NOTI'
const ERROR_DELETE_NOTI = 'ERROR_DELETE_NOTI'

const RELOAD_STATE = 'RELOAD_STATE'

// reducer
export default function reducer (state = initialValue, action) {
  switch (action.type) {
    // LIST
    case LOADING_GET_NOTIS: {
      return loadingReducer(state)
    }
    case ERROR_GET_NOTIS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_NOTIS: {
      return successReducer(state, {
        list: action.payload,
        loaded: true
      })
    }
    // SEARCH
    case LOADING_SEARCH_NOTIS: {
      return loadingReducer(state)
    }
    case ERROR_SEARCH_NOTIS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_SEARCH_NOTIS: {
      return successReducer(state, {
        temp: action.payload
      })
    }
    // CREATE
    case LOADING_ADD_NOTI: {
      return loadingReducer(state)
    }
    case ERROR_ADD_NOTI: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_NOTI: {
      return successReducer(state, {
        list: state.loaded ? [action.payload, ...state.list] : []
      })
    }
    // DETAIL
    case LOADING_GET_NOTI: {
      return loadingReducer(state)
    }
    case ERROR_GET_NOTI: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_NOTI: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_NOTI: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_NOTI: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_NOTI: {
      return successReducer(state, {
        list: updateItem(state.list, action.payload),
        current: action.payload
      })
    }
    // DELETE
    case LOADING_DELETE_NOTI: {
      return loadingReducer(state)
    }
    case ERROR_DELETE_NOTI: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_DELETE_NOTI: {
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
export const getNotifications = (params, extra = {}) => {
  return {
    types: [LOADING_GET_NOTIS, SUCCESS_GET_NOTIS, ERROR_GET_NOTIS],
    promise: () => listNotifications(params),
    ...extra
  }
}

export const addNotification = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_NOTI, SUCCESS_ADD_NOTI, ERROR_ADD_NOTI],
    promise: () => createNotification(data),
    ...extra
  }
}

export const getNotification = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_NOTI, SUCCESS_GET_NOTI, ERROR_GET_NOTI],
    promise: () => detailNotification(id, params),
    ...extra
  }
}

export const editNotification = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_NOTI, SUCCESS_EDIT_NOTI, ERROR_EDIT_NOTI],
    promise: () => updateNotification(id, data),
    ...extra
  }
}

export const deleteNotification = (id, extra = {}) => {
  return {
    types: [LOADING_DELETE_NOTI, SUCCESS_DELETE_NOTI, ERROR_DELETE_NOTI],
    promise: () => removeNotification(id),
    ...extra
  }
}

export const searchNotification = (params, extra = {}) => {
  return {
    types: [LOADING_SEARCH_NOTIS, SUCCESS_SEARCH_NOTIS, ERROR_SEARCH_NOTIS],
    promise: () => listNotifications(params),
    ...extra
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}

export const addOrEditNotification = notification => (dispatch, getState) => {
  const state = getState()
  const list = state.notification.list
  const index = list.findIndex(item => item._id === notification._id)
  if (index === -1) {
    dispatch({
      type: SUCCESS_ADD_NOTI,
      payload: notification
    })
  } else {
    dispatch({
      type: SUCCESS_EDIT_NOTI,
      payload: notification
    })
  }
}
