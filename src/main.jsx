import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.jsx";
import "./index.css";

/* Vercel Web Analytics. Cookieless and with no cross-site identifier, so
   it needs no consent banner - but it is still a second third-party
   script and a real collection of data, so the privacy page says so in
   plain terms rather than quietly keeping its old "no analytics" promise.

   It counts page views and referrers, which is the one thing the site
   could not answer before: whether anyone actually arrives, and from
   where. Both affiliate networks rejected the site for having no
   traffic, so this is the measurement for the thing that matters. */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>
);
