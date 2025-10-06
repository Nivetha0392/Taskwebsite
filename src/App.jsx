import{BrowserRouter as Router,Routes,Route} from 'react-router-dom'

import Home from "./Home.jsx"
import Counter from "./Counter.jsx";
import List from "./List.jsx"
import ToggleText from "./Toggletext.jsx";
import {TextDel} from "./Textinput.jsx"

const App = ()=>{
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Counter" element={<Counter/>}/>
        <Route path="/List" element={<List/>}/>
        <Route path="/Toggletext" element={<ToggleText/>}/>
        <Route path="/Textinput" element={<TextDel/>}/>
      </Routes>
    </Router>
  )
}
export default App