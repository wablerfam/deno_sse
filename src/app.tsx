import { signal } from "@preact/signals";
import { render } from "preact";

const message = signal("");

function App() {
  const handlePushed = () => {
    message.value = "pushed";
  };

  return (
    <div>
      <button type="button" onClick={handlePushed}>
        Click me
      </button>
      <p>{message}</p>
    </div>
  );
}

render(<App />, document.getElementById("root")!);
