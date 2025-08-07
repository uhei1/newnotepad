import { Link } from "react-router-dom";

export default function New() {
  const addNote = () => {};
  return (
    <>
      <h2>노트추가</h2>

      <Link to="/">목록으로</Link>
      <br />
      <button onClick={addNote}>저장</button>
    </>
  );
}
