import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';         
import HomeAdmin from './pages/HomeAdmin';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import UpdateProfile from './pages/UpdateProfile';
import AslTranslator from './pages/AslTranslator';
import LearnASL from './pages/LearnASL';
import ResultPage from './pages/ResultPage';
import UserManagement from './pages/UserManagement';
import AdminASLManager from './pages/AdminASLManager';
import EmotionDetectorPage from './pages/EmotionDetectorPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default user home page */}
        <Route path="/" element={<Home />} />

        {/* Admin home page */}
        <Route path="/home-admin" element={<HomeAdmin />} />
        <Route path="/user-management" element={<UserManagement />} />
        <Route path="/admin/asl-manager" element={<AdminASLManager />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/update-profile" element={<UpdateProfile />} />
        <Route path="/asl-translator" element={<AslTranslator />} />
        <Route path="/learn-asl" element={<LearnASL />} />
        <Route path='/emotion-detector' element={ <EmotionDetectorPage />}></Route>
        <Route path="/result/:word" element={<ResultPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
