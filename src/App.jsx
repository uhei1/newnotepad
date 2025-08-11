import { Navigate, BrowserRouter, Routes, Route } from "react-router-dom";
import List from "./pages/List.jsx";
import New from "./pages/New.jsx";
import Detail from "./pages/Detail.jsx";
import Modify from "./pages/Modify.jsx";
import { NoteProvider } from "./NoteContext";
import "./App.css";

//메모장 앱 : 제목/내용 저장, 삭제, 수정
function App() {
  return (
    <NoteProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<List />} />
          <Route path="/new" element={<New />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/modify/:id" element={<Modify />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </NoteProvider>
  );
}

export default App;
