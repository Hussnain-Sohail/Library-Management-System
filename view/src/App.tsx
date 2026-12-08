import { Routes, Route } from "react-router-dom"
import WelcomeUser from "./WelcomeUser"
import SignUp from "./SignUp"
import LogIn from "./LogIn"
import HomePage from "./HomePage"
import AddNewBook from "./AddNewBook"
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<WelcomeUser />} />
        <Route path="/user/signup" element={<SignUp />} />
        <Route path="/user/login" element={<LogIn />} />
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/admin/addnewbook" element={<AddNewBook />} />

      </Routes>
    </div>
  )
}
export default App
