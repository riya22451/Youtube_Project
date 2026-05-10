import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./Screens/Landing";
import SignIn from "./Screens/SignIn";
import SignUp from "./Screens/SignUp";
import VideoPage from "./Screens/VideoPage";
import Upload from "./Screens/Upload";
import Header from "./components/header";
import { ToastProvider } from "./components/ToastProvider";

export function App(){
  return (
    <ToastProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/watch/:id" element={<VideoPage />} />
          <Route path='/upload' element={<Upload />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  )
}
export default App;