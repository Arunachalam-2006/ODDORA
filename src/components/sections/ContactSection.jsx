'use client'

import useContactForm from '../../hooks/useContactForm'

export default function ContactSection() {
  const {
    values,
    errors,
    prepared,
    mailLink,
    copied,
    handleChange,
    submitInquiry,
    editInquiry,
    resetForm,
    copyEmail,
  } = useContactForm()

  return (
    <section className="contact" id="contact" data-reveal>
      <div className="contact-intro">
        <p className="eyebrow">03 / Start something</p>
        <h2>
          Have a bold idea?
          <br />
          <em>Let&apos;s make it real.</em>
        </h2>
        <p className="contact-copy">
          Tell us where you want to go. We&apos;ll help you build a compelling way
          to get there.
        </p>
        <div className="contact-email-row">
          <a className="email-link" href="mailto:hello@oddora.studio">
            hello@oddora.studio ↗
          </a>
          <button
            className="copy-email-btn"
            type="button"
            onClick={copyEmail}
          >
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>
      </div>

      <form className="contact-form" onSubmit={submitInquiry} noValidate>
        {prepared ? (
          <div className="success-message" role="status" aria-live="polite">
            <span className="success-badge" aria-hidden="true">✓</span>
            <h3>Your inquiry is ready.</h3>
            <p>
              Nothing has been sent yet. Open your email app below to review and
              send the pre-filled inquiry.
            </p>
            <div className="success-actions">
              <a className="button button-lime" href={mailLink}>
                <span>Open email app</span>
                <span className="button-arrow" aria-hidden="true">↗</span>
              </a>
              <div className="success-secondary">
                <button type="button" onClick={editInquiry}>
                  Edit inquiry
                </button>
                <button type="button" onClick={resetForm}>
                  Start over
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Jane Smith"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
              />
              {errors.name && (
                <span className="field-error" id="contact-name-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="jane@company.com"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
              />
              {errors.email && (
                <span className="field-error" id="contact-email-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Tell us about your project</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Timeline, goals, or the short version..."
                rows="4"
                value={values.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && (
                <span className="field-error" id="contact-message-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <button className="button button-lime" type="submit">
              <span>Send inquiry</span>
              <span className="button-arrow" aria-hidden="true">↗</span>
            </button>
          </>
        )}
      </form>
    </section>
  )
}
