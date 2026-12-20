import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { createStore } from 'redux'
import { Provider } from 'react-redux'
import Download from './Download'
import reducer from '../reducers'

const store = createStore(reducer)

it('renders without crashing', async () => {
  const div = document.createElement('div')
  const root = createRoot(div)
  await act(async () => {
    root.render(
      <Provider store={store}>
        <Download />
      </Provider>,
    )
  })
  await act(async () => {
    root.unmount()
  })
})
