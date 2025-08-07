import { Link } from "react-router-dom";

export default function List() {
  return (
    <>
      <h1>NOTEPAD</h1>
      <br />
      <Link to="/new">새메모 만들기</Link>
      <br />
      <Link to="/">목록가기</Link>
    </>
  );
}
