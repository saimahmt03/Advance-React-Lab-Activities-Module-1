import { useState } from "react";
import Button from "./component/Button";
import Page from "./component/Page";

function App() {

  const [title, setTitle] = useState("Hello World");

  function updateTitle() {
    setTitle("Button Clicked!");
  }

  return (
    <div>
      <h1>{title}</h1>

      <Button handleClick={updateTitle} />
      <Page />
    </div>
  );
}

export default App;