import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';

const EMAIL = 'uwimanashema0@gmail.com';

function legacyCopy(text) {
  const input = document.createElement('textarea');
  input.value = text;
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (e) {
    ok = false;
  }
  document.body.removeChild(input);
  return ok;
}

export default function Contact({ onOpenChat }) {
  const [copyState, setCopyState] = useState('idle');
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function finishCopy(ok) {
    setCopyState(ok ? 'copied' : 'failed');
    if (ok) {
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopyState('idle'), 2200);
    }
  }

  function handleCopy() {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(
        () => finishCopy(true),
        () => finishCopy(legacyCopy(EMAIL)),
      );
    } else {
      finishCopy(legacyCopy(EMAIL));
    }
  }

  const feedback = copyState === 'copied'
    ? 'Email copied to clipboard.'
    : copyState === 'failed'
      ? 'Copy failed. Please select the email address instead.'
      : '';

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <Reveal className="contact-panel">
          <div className="contact-copy">
            <p className="kicker">05 — Contact</p>
            <h2>Let's build something <span className="grad-text">together.</span></h2>
            <p>Have a project idea, an opportunity, or just want to say hello? My inbox is open.</p>
            <div className="contact-actions">
              <a className="btn btn-light" href={`mailto:${EMAIL}`}>Say hello <Icon name="arrow-up-right" /></a>
              <button className="btn btn-outline-light" id="copy-email" type="button" onClick={handleCopy}>
                <Icon name="copy" /><span className="copy-label">{copyState === 'copied' ? 'Copied!' : 'Copy email'}</span>
              </button>
              {onOpenChat && (
                <button className="btn btn-outline-light" type="button" onClick={onOpenChat}>
                  <Icon name="message" />Let's chat
                </button>
              )}
            </div>
            <p className="copy-feedback" id="copy-feedback" role="status" aria-live="polite">{feedback}</p>
          </div>
          <div className="contact-links">
            <a className="contact-link" href={`mailto:${EMAIL}`}>
              <span className="contact-link-icon"><Icon name="mail" /></span>
              <span className="contact-link-text"><small>Email</small><strong>{EMAIL}</strong></span>
              <Icon name="arrow-up-right" />
            </a>
            <a className="contact-link" href="https://github.com/Shemabenis" target="_blank" rel="noopener noreferrer">
              <span className="contact-link-icon blue"><Icon name="github" /></span>
              <span className="contact-link-text"><small>GitHub</small><strong>@Shemabenis</strong></span>
              <Icon name="arrow-up-right" />
            </a>
            <a className="contact-link" href="https://www.instagram.com/shema_benis/" target="_blank" rel="noopener noreferrer">
              <span className="contact-link-icon blue"><Icon name="instagram" /></span>
              <span className="contact-link-text"><small>Instagram</small><strong>@shema_benis</strong></span>
              <Icon name="arrow-up-right" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
