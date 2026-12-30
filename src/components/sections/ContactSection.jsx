'use client'

import useContactForm from '../../hooks/useContactForm'

export default function ContactSection() {
  const { sent, submitInquiry, resetForm } = useContactForm()

  return (
    <section className="contact" id="contact" data-reveal>
      <div className="contact-intro">
        <p className="eyebrow">03 / Start something</p>
        <h2>Have a bold idea?<br /><em>Let&apos;s make it real.</em></h2>
        <p>Tell us where you want to go. We&apos;ll help you build a compelling way to get there.</p>
        <a className="email-link" href="mailto:hello@oddora.studio">hello@oddora.studio ↗</a>
      </div>
      <form className="contact-form" onSubmit={submitInquiry}>
        {sent ? (
          <div className="success-message" role="status">
            <span>✓</span>
            <h3>Message received.</h3>
            <p>Thanks for reaching out. We&apos;ll be in touch soon.</p>
            <button type="button" onClick={resetForm}>Send another message</button>
          </div>
        ) : (
          <>
            <label>
              <span>Your name</span>
              <input type="text" name="name" placeholder="Jane Smith" required />
            </label>
            <label>
              <span>Email address</span>
              <input type="email" name="email" placeholder="jane@company.com" required />
            </label>
            <label>
              <span>Tell us about your project</span>
              <textarea name="message" placeholder="The short version..." rows="4" required />
            </label>
            <button className="button button-lime" type="submit">Send inquiry <span>↗</span></button>
          </>
        )}
      </form>
    </section>
  )
}
