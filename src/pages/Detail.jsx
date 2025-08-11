import { useNavigate, useParams } from "react-router-dom";
import { useNote } from "../NoteContext";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notes, setNotes } = useNote();

  const note = notes.find((note) => note.id === Number(id));

  const goList = () => {
    navigate("/");
  };

  const deleteNote = () => {
    setNotes(notes.filter((note) => note.id !== Number(id)));
    alert("삭제되었습니다.");
    navigate("/");
  };

  const goModNote = () => {
    navigate("/modify/" + Number(id));
  };

  return (
    <>
      <h1>Detail</h1>
      <h2>제목 : {note.title}</h2>
      <p>{note.content}</p>

      <button onClick={goList}>목록으로</button>
      <br />
      <button onClick={goModNote}>수정</button>
      <br />
      <button onClick={deleteNote}>삭제</button>
    </>
  );
}
