import { test } from "vitest";
import * as useToast from "../.bench-app/components/ui/use-toast";

// Read the export once: each access through the module namespace goes through
// a getter that would be measured too.
const reducer = useToast.reducer;

type State = Parameters<typeof reducer>[0];
type Toast = State["toasts"][number];

function makeToasts(count: number): Toast[] {
  return Array.from({ length: count }, (_, i) => ({
    id: String(i),
    title: `Sale ${i} saved`,
    description: "The sale was added to the table.",
    open: true,
  }));
}

const fullState: State = { toasts: makeToasts(100) };

test("toast reducer", async ({ bench }) => {
  await bench.compare(
    bench("add 1000 toasts", () => {
      let state: State = { toasts: [] };
      for (let i = 0; i < 1000; i++) {
        state = reducer(state, {
          type: "ADD_TOAST",
          toast: { id: String(i), title: `Sale ${i} saved`, open: true },
        });
      }
    }),
    bench("update and remove each of 100 toasts", () => {
      let state = fullState;
      for (let i = 0; i < 100; i++) {
        state = reducer(state, {
          type: "UPDATE_TOAST",
          toast: { id: String(i), title: `Sale ${i} updated` },
        });
      }
      for (let i = 0; i < 100; i++) {
        state = reducer(state, { type: "REMOVE_TOAST", toastId: String(i) });
      }
    }),
  );
});
