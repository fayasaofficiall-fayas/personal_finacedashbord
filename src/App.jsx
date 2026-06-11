import { Routes, Route } from 'react-router-dom';
import HomePage from './component/Page/HomePage/HomePage';
import { ThemeContext } from './context';
import { Navbar } from './component/HeaderCompnent/Navbar/Navbar';
import { useState } from 'react';
import "./App.css"

const App = () => {
  const [datas, setDatas] = useState([])
  const [hidden, setHidden] = useState(true)
  const [search, setSearch] = useState('')
  const [edit, setEdit] = useState(null)
  const [error, setError] = useState("")
  const [state, setState] = useState({
    id: "",
    amount: '',
    income: '',
    title: "",
    date: "",
    category: "choose",
  })


  return (
    <>
      <ThemeContext.Provider value={{ state, setDatas, datas, setState, search, setSearch, hidden, setHidden, edit, setEdit, error, setError }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </ThemeContext.Provider>



    </>
  )
}
export default App