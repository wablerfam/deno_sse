import { signal } from "@preact/signals";
import { render } from "preact";
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";
import type { Router } from "./router.ts";

const link = new RPCLink({
  url: "http://localhost:3000/rpc",
});

const client: RouterClient<Router> = createORPCClient(link);

const message = signal("");

function App() {
  const handlePushed = async () => {
    message.value = "";

    const iterator = await client.pushMessages();
    for await (const event of iterator) {
      message.value = event.message;
    }
  };

  return (
    <div>
      <button type="button" onClick={handlePushed}>
        Click me
      </button>
      <pre>{message}</pre>
    </div>
  );
}

render(<App />, document.getElementById("root")!);
