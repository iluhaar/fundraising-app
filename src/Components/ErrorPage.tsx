import React from 'react';

import { useRouteError } from "react-router-dom";

function errorText(error: unknown) {
  if (typeof error === "object" && error !== null) {
    if ("statusText" in error && error.statusText) {
      return String(error.statusText);
    }
    if ("message" in error && error.message) {
      return String(error.message);
    }
  }
  return "Unknown error";
}

export function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <div id="error-page">
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{errorText(error)}</i>
      </p>
    </div>
  );
}
