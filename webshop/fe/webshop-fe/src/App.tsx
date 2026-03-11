import { Provider } from 'react-redux';
import './App.css';
import { store } from './redux/store.js';
import Router from './Router.js';

function App() {

  return (
    <>
      <Provider store={store} >
        <Router />
      </Provider>
    </>
  )
}

export default App
