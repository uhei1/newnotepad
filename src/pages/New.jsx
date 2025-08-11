import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useNote } from "../NoteContext";

export default function New() {
  const navigate = useNavigate();
  const titleRef = useRef();
  const contentRef = useRef();
  const { notes, setNotes } = useNote();

  const goToList = () => {
    navigate("/");
  };
  const addNote = () => {
    if (!titleRef.current.value) {
      alert("제목을 입력하세요");
      return;
    }
    if (!contentRef.current.value) {
      alert("내용을 입력하세요.");
      return;
    }

    const newMemo = {
      id: Date.now(),
      title: titleRef.current.value,
      content: contentRef.current.value
    };

    setNotes((notes) => [...notes, newMemo]);

    alert("저장되었습니다.");
    navigate("/");
  };

  return (
    <>
      <h2>새 메모</h2>
      <br />
      <label htmlFor="title">제목</label>
      <input type="text" id="title" ref={titleRef} />
      <br />
      <br />
      <label htmlFor="content">내용</label>
      <textarea id="content" ref={contentRef} rows={5} cols={40} />

      <br />
      <button onClick={goToList}>목록으로</button>
      <br />
      <button onClick={addNote}>저장</button>
    </>
  );
}
