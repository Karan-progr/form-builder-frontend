import { Routes, Route } from "react-router-dom";
import NewForm from "./pages/NewForm";
import FormIdPage from "./pages/FormIdPage";
import GetForm from "./pages/GetForm"
import Successfull from "./pages/Successfull";
import Responses from "./pages/Responses";
import Select from "./components/Select";
import PageNotFound from "./pages/PageNotFound";
import FormNotFound from "./pages/FormNotFound";
import Rough from "./pages/Rough"

function App() {
  return (
    <Routes>
      <Route path="/create-form" element={<NewForm/>}/>
      <Route path="/show-form-url/:FormId" element={<FormIdPage />}/>
      <Route path="/get-form/:FormId" element={<GetForm/>}/>
      <Route path="/submitted" element={<Successfull />}></Route>
      <Route path="/get-responses" element={<Responses />}></Route>
      <Route path="/form-not-found" element={<FormNotFound />}></Route>
      <Route path="/rough" element={<Rough />}></Route>
      <Route path="*" element={<PageNotFound />}></Route>
    </Routes>
  )
}

export default App;
