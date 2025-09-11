
import './App.css'
import ChangeColor from './components/01-changeColor'
import IncDecButton from './components/02-incDecButton'
import PasswordGenerator from './components/03 passwordGenerator'
import Converter from './components/04-CurrencyConverter/converter'
import Login from './components/05-ContextApi/Components/Login'
import Profile from './components/05-ContextApi/Components/Profile'
import UserContextProvider from './components/05-ContextApi/Context/UserContextProvider'
import {Provider} from 'react-redux'
import AddTodo from './components/06-ReduxToolKit/compo/AddTodo'
import Todos from './components/06-ReduxToolKit/compo/Todos'
import {store} from './components/06-ReduxToolKit/app/store'

function App() {
  return (
    <>
<IncDecButton/>
<br />
<ChangeColor/>
<br />
<PasswordGenerator/>
<br />
<Converter/>
<br />
<UserContextProvider>
<Login/>
<br />
<Profile/>
</UserContextProvider>
<br />

<Provider store={store}>
  <AddTodo/>
  <Todos/>
</Provider>
    </>
  )
}

export default App
