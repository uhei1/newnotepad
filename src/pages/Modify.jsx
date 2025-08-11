import { useParams, useNavigate } from "react-router-dom";
import { useNote } from "../NoteContext";
import { useState } from "react";

export default function Modify() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notes, setNotes } = useNote();
  const note = notes.find((note) => note.id === Number(id));
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const goList = () => {
    navigate("/");
  };

  const modify = () => {
    const newNote = {
      id: Number(id),
      title: title,
      content: content
    };

    setNotes(notes.map((note) => (note.id === Number(id) ? newNote : note)));

    alert("수정되었습니다.");
    navigate("/");
  };

  return (
    <>
      <h1>Modify</h1>
      <label htmlFor="title">제목</label>
      <input
        type="text"
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <label htmlFor="content">내용</label>
      <textarea
        rows={5}
        cols={40}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br />
      <button onClick={modify}>수정</button>
      <br />
      <button onClick={goList}>목록으로</button>
    </>
  );
}
