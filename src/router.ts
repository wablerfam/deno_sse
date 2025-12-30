import { os } from "@orpc/server";
import { eventIterator } from "@orpc/server";
import * as v from "valibot";

const messageSchema = v.object({
  message: v.string(),
});

export const router = {
  pushMessages: os
    .output(eventIterator(messageSchema))
    .handler(async function* () {
      yield { message: "pushed" };

      await new Promise((resolve) => setTimeout(resolve, 1000));
      yield { message: "pushed\nloading" };

      await new Promise((resolve) => setTimeout(resolve, 1000));
      yield { message: "pushed\nloading\ncomplete" };
    }),
};

export type Router = typeof router;
