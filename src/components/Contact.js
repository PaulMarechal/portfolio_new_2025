import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./Primitives";
import "./contact.css";

const OpticalScene = lazy(() => import("./OpticalScene"));
const CONTACT_EMAIL = "devxr.fr@gmail.com";

function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [fieldErrors, setFieldErrors] = useState({});
  const requestRef = useRef(null);
  const feedbackRef = useRef(null);

  useEffect(() => () => requestRef.current?.abort(), []);
  useEffect(() => {
    if (status === "success" || status === "error")
      feedbackRef.current?.focus();
  }, [status]);

  async function submit(event) {
    event.preventDefault();
    if (requestRef.current) return;
    const body = new FormData(event.currentTarget);
    const controller = new AbortController();
    requestRef.current = controller;
    setFieldErrors({});
    setStatus("submitting");
    try {
      const response = await fetch("https://formspree.io/f/xkgdloyw", {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (response.ok) {
        setStatus("success");
      } else {
        const payload = await response.json().catch(() => null);
        const errors = {};
        for (const error of payload?.errors || []) {
          if (["email", "name", "message"].includes(error.field)) {
            errors[error.field] = "Vérifiez ce champ avant de réessayer.";
          }
        }
        setFieldErrors(errors);
        setStatus("error");
      }
    } catch (error) {
      if (error.name !== "AbortError") setStatus("error");
    } finally {
      requestRef.current = null;
    }
  }

  if (status === "success")
    return (
      <div
        className="contact-feedback contact-feedback-success"
        role="status"
        aria-live="polite"
        tabIndex={-1}
        ref={feedbackRef}
      >
        <span className="contact-success-mark" aria-hidden="true">
          ↗
        </span>
        <h2>Merci pour votre message.</h2>
        <p>
          Votre message a bien été transmis. Je reviens vers vous rapidement.
        </p>
      </div>
    );

  return (
    <form
      className="contact-form"
      onSubmit={submit}
      aria-label="Envoyer un message à Paul Maréchal"
      aria-busy={status === "submitting"}
    >
      <p className="contact-form-heading">Parlons de votre projet.</p>
      <div className="contact-form-row">
        <div className="contact-field">
          <label htmlFor="contact-name">
            Votre nom <span>(requis)</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Comment vous appelez-vous ?"
            required
            maxLength={120}
            aria-invalid={!!fieldErrors.name}
            aria-describedby={
              fieldErrors.name ? "contact-name-error" : undefined
            }
          />
          {fieldErrors.name ? (
            <p id="contact-name-error" className="contact-field-error">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>
        <div className="contact-field">
          <label htmlFor="contact-email">
            Votre email <span>(requis)</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="vous@entreprise.fr"
            required
            maxLength={254}
            aria-invalid={!!fieldErrors.email}
            aria-describedby={
              fieldErrors.email ? "contact-email-error" : undefined
            }
          />
          {fieldErrors.email ? (
            <p id="contact-email-error" className="contact-field-error">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>
      <div className="contact-field contact-message-field">
        <label htmlFor="contact-message">
          Votre idée <span>(requis)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Le contexte, l’envie, ce que vous imaginez…"
          required
          rows={5}
          maxLength={12000}
          aria-invalid={!!fieldErrors.message}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
        />
        {fieldErrors.message ? (
          <p id="contact-message-error" className="contact-field-error">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>
      {status === "error" ? (
        <div
          className="contact-feedback contact-feedback-error"
          role="alert"
          tabIndex={-1}
          ref={feedbackRef}
        >
          <p>
            L’envoi n’a pas abouti. Votre message est conservé dans le
            formulaire : vous pouvez réessayer ou m’écrire à{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      ) : null}
      <div className="contact-form-bottom">
        <p>
          Une idée, un contexte,
          <br />
          et la conversation commence.
        </p>
        <button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Envoi en cours…" : "Envoyer le message"}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}

export default function Contact() {
  const reducedMotion = useReducedMotion();
  return (
    <div className="contact-page page">
      <div className="contact-inner">
        <header className="contact-intro">
          <p className="contact-kicker">
            Contact / Commençons une conversation
          </p>
        </header>
        <div className="contact-layout">
          <div className="contact-invitation">
            <h1 className="contact-title">
              CRÉONS UNE
              <br />
              EXPÉRIENCE
              <br />
              <span>QUI MARQUE.</span>
            </h1>
            <p>
              Une interface à repenser.
              <br />
              Une expérience 3D à imaginer.
              <br />
              Une idée qui mérite de prendre vie.
            </p>
            <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
              <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-optical" aria-hidden="true">
              <Suspense fallback={<div className="contact-optical-fallback" />}>
                <OpticalScene mode="contact" reducedMotion={reducedMotion} />
              </Suspense>
            </div>
            <span className="contact-object-caption" aria-hidden="true">
              De l’idée à la matière.
            </span>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
