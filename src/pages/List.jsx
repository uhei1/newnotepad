import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useNote } from "../NoteContext";
import "./List.css";

export default function List() {
  const navigate = useNavigate();
  const { notes, setNotes } = useNote();

  const goDetail = (id) => {
    navigate(`/detail/${id}`);
  };

  return (
    <>
      <h1>NOTEPAD</h1>
      <br />
      {notes.length > 0 ? (
        <table className="note-table">
          <thead>
            <tr>
              <th>id</th>
              <th>제목</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note, index) => (
              <tr key={note.id}>
                <td>{index}</td>
                <td
                  onClick={() => goDetail(note.id)}
                  style={{ cursor: "pointer", color: "blue" }}
                >
                  {note.title}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div>데이터가 없습니다.</div>
      )}
      <br />
      <Link to="/new">새메모 만들기</Link>
    </>
  );
}
