import { Suspense } from "react";
import App from "./App";
import LoaderPage from "./components/loaders/LoaderPage";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";

export default function Index() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
      <Suspense fallback={<LoaderPage />}>
        <App />
      </Suspense>
    </>
  );
}
