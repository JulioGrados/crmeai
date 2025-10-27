import {
  listEmails,
  createEmail,
  detailEmail,
  updateEmail,
  removeEmail
} from 'utils/api/emails'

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

const LOADING_GET_EMAILS = 'LOADING_GET_EMAILS'
const SUCCESS_GET_EMAILS = 'SUCCESS_GET_EMAILS'
const ERROR_GET_EMAILS = 'ERROR_GET_EMAILS'

const LOADING_ADD_EMAIL = 'LOADING_ADD_EMAIL'
const SUCCESS_ADD_EMAIL = 'SUCCESS_ADD_EMAIL'
const ERROR_ADD_EMAIL = 'ERROR_ADD_EMAIL'

const LOADING_GET_EMAIL = 'LOADING_GET_EMAIL'
const SUCCESS_GET_EMAIL = 'SUCCESS_GET_EMAIL'
const ERROR_GET_EMAIL = 'ERROR_GET_EMAIL'

const LOADING_EDIT_EMAIL = 'LOADING_EDIT_EMAIL'
const SUCCESS_EDIT_EMAIL = 'SUCCESS_EDIT_EMAIL'
const ERROR_EDIT_EMAIL = 'ERROR_EDIT_EMAIL'

const LOADING_DELETE_EMAIL = 'LOADING_DELETE_EMAIL'
const SUCCESS_DELETE_EMAIL = 'SUCCESS_DELETE_EMAIL'
const ERROR_DELETE_EMAIL = 'ERROR_DELETE_EMAIL'

const RELOAD_STATE = 'RELOAD_STATE'
const RELOAD_LIST_EMAIL = 'RELOAD_LIST_EMAIL'

const addEmailsUser = (userId, emails, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list[index].emails = emails
  } else {
    list.push({ user: userId, emails })
  }
  return list
}

const addEmailUser = (userId, email, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    list[index].emails.unshift(email)
  } else {
    list.push({ user: userId, emails: [email] })
  }
  return list.slice()
}

const editEmailUser = (userId, email, list) => {
  const index = list.findIndex(item => item.user === userId)
  if (index !== -1) {
    const indexEmail = list[index].emails.findIndex(
      item => item._id === email._id
    )
    if (indexEmail !== -1) {
      list[index].emails[indexEmail] = email
    } else {
      list[index].emails.unshift(email)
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
    case LOADING_GET_EMAILS: {
      return loadingReducer(state)
    }
    case ERROR_GET_EMAILS: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_EMAILS: {
      return successReducer(state, {
        list: addEmailsUser(action.userId, action.payload, state.list),
        loaded: true
      })
    }
    // CREATE
    case LOADING_ADD_EMAIL: {
      return loadingReducer(state)
    }
    case ERROR_ADD_EMAIL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_ADD_EMAIL: {
      return successReducer(state, {
        list: state.list
      })
    }
    // DETAIL
    case LOADING_GET_EMAIL: {
      return loadingReducer(state)
    }
    case ERROR_GET_EMAIL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_GET_EMAIL: {
      return successReducer(state, {
        current: action.payload
      })
    }
    // UPDATE
    case LOADING_EDIT_EMAIL: {
      return loadingReducer(state)
    }
    case ERROR_EDIT_EMAIL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_EDIT_EMAIL: {
      return successReducer(state, {
        list: editEmailUser(action.userId, action.payload, state.list),
        current: action.payload
      })
    }
    // DELETE
    case LOADING_DELETE_EMAIL: {
      return loadingReducer(state)
    }
    case ERROR_DELETE_EMAIL: {
      return errorReducer(state, action.payload)
    }
    case SUCCESS_DELETE_EMAIL: {
      return successReducer(state, {
        list: removeItem(state.list, action.payload)
      })
    }
    // RELOAD LIST
    case RELOAD_LIST_EMAIL: {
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
export const getEmails = (params, extra = {}) => {
  return {
    types: [LOADING_GET_EMAILS, SUCCESS_GET_EMAILS, ERROR_GET_EMAILS],
    promise: () => listEmails(params),
    ...extra
  }
}

export const addEmail = (data, extra = {}) => {
  return {
    types: [LOADING_ADD_EMAIL, SUCCESS_ADD_EMAIL, ERROR_ADD_EMAIL],
    promise: () => createEmail(data),
    ...extra
  }
}

export const getEmail = (id, params, extra = {}) => {
  return {
    types: [LOADING_GET_EMAIL, SUCCESS_GET_EMAIL, ERROR_GET_EMAIL],
    promise: () => detailEmail(id, params),
    ...extra
  }
}

export const editEmail = (id, data, extra = {}) => {
  return {
    types: [LOADING_EDIT_EMAIL, SUCCESS_EDIT_EMAIL, ERROR_EDIT_EMAIL],
    promise: () => updateEmail(id, data),
    ...extra
  }
}

export const deleteEmail = (id, extra = {}) => {
  return {
    types: [LOADING_DELETE_EMAIL, SUCCESS_DELETE_EMAIL, ERROR_DELETE_EMAIL],
    promise: () => removeEmail(id),
    ...extra
  }
}

export const addOrEditEmail = email => {
  return {
    type: SUCCESS_EDIT_EMAIL,
    payload: email,
    userId: email.linked.ref
  }
}

export const reloadState = () => {
  return {
    type: RELOAD_STATE
  }
}

export const reloadList = user => {
  return {
    type: RELOAD_LIST_EMAIL,
    userId: user
  }
}
