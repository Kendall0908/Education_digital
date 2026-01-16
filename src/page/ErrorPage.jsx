import React from "react";
import { Link, useRouteError } from "react-router-dom";

export default function ErrorPage() {
  const err = useRouteError();
  const status = err?.status || 404;

  return (
    <div style={{ padding: 16, paddingBottom: 90 }}>
      <h2>Oups</h2>
      <p>Erreur {status}</p>
      <p>
        <Link to="/">Retour à l’accueil</Link>
      </p>
    </div>
  );
}
