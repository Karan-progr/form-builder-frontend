import { Routes, Route } from "react-router-dom";
import NewForm from "./pages/NewForm";
import FormIdPage from "./pages/FormIdPage";
import GetForm from "./pages/GetForm"
import Successfull from "./pages/Successfull";
import Responses from "./pages/Responses";
import Select from "./components/Select";

function App() {
  return (
    <Routes>
      <Route path="/create-form" element={<NewForm/>}/>
      <Route path="/show-form-url/:FormId" element={<FormIdPage />}/>
      <Route path="/get-form/:FormId" element={<GetForm/>}/>
      <Route path="/submitted" element={<Successfull />}></Route>
      <Route path="/get-response" element={<Responses />}></Route>
      <Route path="/rough" element={<Select />}></Route>
    </Routes>
  )
}

export default App;
