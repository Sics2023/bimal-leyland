import { Suspense, lazy, useEffect, useState } from "react";
import { ASSISTANT_EVENT } from "@/lib/events";
import { AssistantPill } from "@/components/site/AssistantPill";

// Page speed: the assistant (chat UI + answer engine + full vehicle data) only downloads when someone opens it.
// Until then only the "Ask us anything" pill is on the page.
const Assistant = lazy(() =>
  import("@/components/site/Assistant").then((m) => ({ default: m.Assistant })),
);

export function AssistantLoader() {
  const [start, setStart] = useState<{ prompt?: string } | null>(null);
  useEffect(() => {
    if (start) return;
    const on = (e: Event) => setStart({ prompt: (e as CustomEvent).detail?.prompt });
    window.addEventListener(ASSISTANT_EVENT, on);
    return () => window.removeEventListener(ASSISTANT_EVENT, on);
  }, [start]);

  if (!start) return <AssistantPill onClick={() => setStart({})} />;
  return (
    <Suspense fallback={<AssistantPill onClick={() => {}} />}>
      <Assistant initialOpen initialPrompt={start.prompt} />
    </Suspense>
  );
}
