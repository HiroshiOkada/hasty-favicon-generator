import React from 'react'
import { createRoot } from 'react-dom/client'
import { createStore, compose } from 'redux'
import { Provider } from 'react-redux'
import './index.css'
import App from './components/App'
import reducer from './reducers'
import { getImageWatcher } from './tasks'

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
const store = createStore(reducer, composeEnhancers())

const imageWatcher = getImageWatcher(store)
store.subscribe(imageWatcher)

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>,
)
