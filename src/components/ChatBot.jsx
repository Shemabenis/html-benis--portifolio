import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

const EMAIL = 'uwimanashema0@gmail.com';

const START_REPLIES = [
  'I have a job or internship',
  'I have a project idea',
  'Just saying hello',
  'Tell me about Benis',
];
const JOB_ROLE_REPLIES = ['Internship', 'Part-time / freelance', 'Full-time junior role', 'Something else'];
const JOB_FUN_REPLIES = ['Coffee ☕', 'Tea 🍵', 'Juice 🧃', 'No coffee, just code 😄'];
const PROJECT_TYPE_REPLIES = ['Website', 'Web app', 'School project', 'Something else'];
const HELLO_ROLE_REPLIES = ['Student', 'Developer', 'Recruiter', 'Just curious'];
const ABOUT_REPLIES = ['See projects', 'See contact details', 'Start over'];

function mailto(subject, body) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function withArticle(word) {
  return `${/^[aeiou]/i.test(word) ? 'an' : 'a'} ${word}`;
}

function funLine(fun) {
  const f = (fun || '').toLowerCase();
  if (f.includes('coffee')) return 'Coffee first, then code. A solid plan. ☕';
  if (f.includes('tea')) return 'Tea and code — calm and focused. 🍵';
  if (f.includes('juice')) return 'Fresh juice, fresh ideas. 🧃';
  return 'Code is the best fuel anyway. 😄';
}

function getNode(step, ctx) {
  switch (step) {
    case 'start':
      return {
        messages: [{
          text: "Hi there! 👋 I'm Benis's assistant. I can help you reach Benis or answer questions about him. What would you like to do?",
        }],
        replies: START_REPLIES,
        input: true,
        placeholder: 'Type your answer...',
      };
    case 'job-role':
      return {
        messages: [{
          text: 'Nice! Benis is open to internships, part-time work, and junior roles. What kind of role do you have in mind?',
        }],
        replies: JOB_ROLE_REPLIES,
        input: true,
        placeholder: 'Type the role...',
      };
    case 'job-from':
      return {
        messages: [{
          text: 'Great. Which company or team are you from? (Tap Skip if you want to keep it short.)',
        }],
        replies: ['Skip'],
        input: true,
        placeholder: 'Company or team name...',
      };
    case 'job-guide': {
      const fromLine = ctx.from ? `I'm ${ctx.from}. ` : '';
      const role = (ctx.role || 'job').toLowerCase();
      const body = `Hi Benis,\n\n${fromLine}I have ${withArticle(role)} opportunity and I'd like to talk with you about it.\n\nBest regards,\n`;
      return {
        messages: [{
          text: `Perfect — here is the best way to reach Benis. 📧\n\nEmail: ${EMAIL}\n\nTap "Email Benis" and I'll open a ready-made message with your answers. Or copy the address and write from your own inbox.`,
          actions: [
            { label: 'Email Benis', href: mailto('Job opportunity for UWIMANA SHEMA Benis', body) },
            { label: 'Copy email', copy: true },
          ],
        }],
        replies: ['One more thing 😄'],
      };
    }
    case 'job-fun':
      return {
        messages: [{
          text: "While you write that email, here's a light one: what keeps you going while you work?",
        }],
        replies: JOB_FUN_REPLIES,
        input: true,
        placeholder: 'Type your answer...',
      };
    case 'job-wrap':
      return {
        messages: [{
          text: `All set! 🎉 Here is a quick recap:\n\n• Role: ${ctx.role || 'Not shared'}\n• From: ${ctx.from || 'Not shared'}\n• Fuel: ${ctx.fun || 'Not shared'}\n\n${funLine(ctx.fun)}\n\nSend the email above, or use the Contact section. Benis will reply as soon as he can.`,
        }],
        replies: ['Open contact section', 'Start over'],
      };
    case 'project-type':
      return {
        messages: [{ text: 'Cool! I love a good idea. What kind of project is it?' }],
        replies: PROJECT_TYPE_REPLIES,
        input: true,
        placeholder: 'Website, web app, school project...',
      };
    case 'project-desc':
      return {
        messages: [{ text: 'Tell me about it in one or two lines. What should it do?' }],
        replies: [],
        input: true,
        placeholder: 'Describe your idea...',
      };
    case 'project-guide': {
      const type = ctx.projectType || 'project';
      const body = `Hi Benis,\n\nI have an idea for ${withArticle(type.toLowerCase())}. ${ctx.projectDesc}\n\nCould we talk about it?\n\nThanks!\n`;
      return {
        messages: [{
          text: `That sounds interesting! 🙌\n\nTo move it forward, email Benis at ${EMAIL}. Tap "Email Benis" and your idea will already be in the message.`,
          actions: [
            { label: 'Email Benis', href: mailto(`Project idea: ${type}`, body) },
            { label: 'Copy email', copy: true },
          ],
        }],
        replies: ['Tell me about Benis', 'Start over'],
      };
    }
    case 'hello-name':
      return {
        messages: [{ text: "Hello! 👋 I'm glad you stopped by. What's your name?" }],
        replies: [],
        input: true,
        placeholder: 'Your name...',
      };
    case 'hello-role':
      return {
        messages: [{ text: `Nice to meet you, ${ctx.name || 'friend'}! What do you do?` }],
        replies: HELLO_ROLE_REPLIES,
        input: true,
        placeholder: 'Student, developer, recruiter...',
      };
    case 'hello-guide':
      return {
        messages: [{
          text: `Thanks for saying hello, ${ctx.name || 'friend'}! You can reach Benis by email at ${EMAIL}, on GitHub, or on LinkedIn from the Contact section.`,
          actions: [
            {
              label: 'Email Benis',
              href: mailto(
                'Hello from your portfolio',
                `Hi Benis,\n\nMy name is ${ctx.name || ''} and I stopped by your portfolio to say hello.\n\n`,
              ),
            },
            { label: 'Copy email', copy: true },
          ],
        }],
        replies: ['See projects', 'Start over'],
      };
    case 'about':
      return {
        messages: [{
          text: "Here's the short version:\n\n• Name: UWIMANA SHEMA Benis\n• Role: Computer Science student\n• Focus: Web development and problem solving\n• Skills: HTML, CSS, JavaScript, Python, React, SQL basics, Git\n• Status: Learning by building, open to internships\n\nWant to see the work?",
        }],
        replies: ABOUT_REPLIES,
      };
    case 'fallback':
    default:
      return {
        messages: [{
          text: `I'm still a simple assistant, so I may have missed that. 🙂\n\nPick an option below, or email Benis directly at ${EMAIL}.`,
          actions: [
            { label: 'Email Benis', href: mailto('Hello Benis', 'Hi Benis,\n\n') },
            { label: 'Copy email', copy: true },
          ],
        }],
        replies: START_REPLIES,
        input: true,
        placeholder: 'Type your answer...',
      };
  }
}

function decide(step, text) {
  const t = text.toLowerCase();

  if (t === 'start over') return { step: 'start' };
  if (step === 'about' && t.includes('project')) return { goTo: 'projects' };
  if (step === 'hello-guide' && t.includes('project')) return { goTo: 'projects' };
  if ((step === 'about' || step === 'job-wrap') && t.includes('contact')) return { goTo: 'contact' };
  if ((step === 'project-guide' || step === 'about') && t.includes('benis')) return { step: 'about' };

  switch (step) {
    case 'start':
    case 'fallback': {
      if (/(job|hire|hiring|intern|work|vacanc|position|salary|role)/.test(t)) return { step: 'job-role' };
      if (/(project|idea|build|app|website|collab|help|design)/.test(t)) return { step: 'project-type' };
      if (/(hello|hi|hey|how are|good (morning|afternoon|evening)|nice)/.test(t)) return { step: 'hello-name' };
      if (/(benis|about|who|skill|stud|school|learn)/.test(t)) return { step: 'about' };
      return { step: 'fallback' };
    }
    case 'job-role':
      return { step: 'job-from' };
    case 'job-from':
      return { step: 'job-guide' };
    case 'job-guide':
      return { step: 'job-fun' };
    case 'job-fun':
      return { step: 'job-wrap' };
    case 'project-type':
      return { step: 'project-desc' };
    case 'project-desc':
      return { step: 'project-guide' };
    case 'hello-name':
      return { step: 'hello-role' };
    case 'hello-role':
      return { step: 'hello-guide' };
    case 'about':
      return decide('start', text);
    default:
      return { step: 'start' };
  }
}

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

export default function ChatBot({ open, onOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [replies, setReplies] = useState([]);
  const [typing, setTyping] = useState(false);
  const [inputEnabled, setInputEnabled] = useState(false);
  const [placeholder, setPlaceholder] = useState('Type your answer...');
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);

  const stepRef = useRef('start');
  const ctxRef = useRef({});
  const timersRef = useRef([]);
  const idRef = useRef(0);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const copyTimerRef = useRef(0);

  function nextId() {
    idRef.current += 1;
    return idRef.current;
  }

  function clearTimers() {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    window.clearTimeout(copyTimerRef.current);
  }

  function pushBot(msg) {
    setMessages((prev) => [...prev, { id: nextId(), role: 'bot', ...msg }]);
  }

  function runBot(step) {
    stepRef.current = step;
    const node = getNode(step, ctxRef.current);
    setReplies([]);
    setInputEnabled(false);
    setTyping(true);

    const timer = window.setTimeout(() => {
      setTyping(false);
      node.messages.forEach((msg) => pushBot(msg));
      setReplies(node.replies || []);
      setInputEnabled(Boolean(node.input));
      setPlaceholder(node.placeholder || 'Type your answer...');
      if (node.input) {
        const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
        timersRef.current.push(focusTimer);
      }
    }, 600);
    timersRef.current.push(timer);
  }

  function goTo(id) {
    onClose();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, 80);
    timersRef.current.push(timer);
  }

  function submit(raw) {
    const text = String(raw).trim();
    if (!text || typing) return;

    setMessages((prev) => [...prev, { id: nextId(), role: 'user', text }]);
    setDraft('');
    setReplies([]);
    setInputEnabled(false);

    const step = stepRef.current;
    const ctx = ctxRef.current;
    const lower = text.toLowerCase();

    if (step === 'job-role') ctx.role = text;
    if (step === 'job-from') ctx.from = lower === 'skip' ? '' : text;
    if (step === 'job-fun') ctx.fun = text;
    if (step === 'project-type') ctx.projectType = text;
    if (step === 'project-desc') ctx.projectDesc = text;
    if (step === 'hello-name') ctx.name = text;
    if (step === 'hello-role') ctx.visitorRole = text;

    const action = decide(step, text);
    if (action.goTo) {
      goTo(action.goTo);
      return;
    }
    runBot(action.step);
  }

  function handleCopy() {
    const done = (ok) => {
      setCopied(Boolean(ok));
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(
        () => done(true),
        () => done(legacyCopy(EMAIL)),
      );
    } else {
      done(legacyCopy(EMAIL));
    }
  }

  /* Start a fresh conversation each time the chat opens */
  useEffect(() => {
    if (!open) return undefined;

    clearTimers();
    setMessages([]);
    setReplies([]);
    setTyping(false);
    setInputEnabled(false);
    setDraft('');
    setCopied(false);
    ctxRef.current = {};
    stepRef.current = 'start';
    runBot('start');

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 350);
    timersRef.current.push(focusTimer);

    return () => clearTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /* Close with Escape */
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  /* Keep the newest message in view */
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, replies, open]);

  function handleSubmit(event) {
    event.preventDefault();
    submit(draft);
  }

  return (
    <>
      <button
        type="button"
        className="chat-launcher"
        aria-label="Open chat with Benis's assistant"
        aria-controls="chat-panel"
        aria-expanded={open}
        onClick={onOpen}
      >
        <Icon name="message" />
        <span className="chat-launcher-dot" aria-hidden="true" />
      </button>

      {open && (
        <section
          id="chat-panel"
          className="chat-panel"
          role="dialog"
          aria-label="Chat with Benis's assistant"
        >
          <header className="chat-head">
            <span className="chat-avatar" aria-hidden="true"><Icon name="code" /></span>
            <div className="chat-head-text">
              <strong>Benis's Assistant</strong>
              <span><i className="chat-online" aria-hidden="true" />Online · ready to chat</span>
            </div>
            <button type="button" className="chat-close" aria-label="Close chat" onClick={onClose}>
              <Icon name="close" />
            </button>
          </header>

          <div className="chat-body" ref={listRef} role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-msg ${msg.role}`}>
                <div className="chat-bubble">
                  <p>{msg.text}</p>
                  {msg.actions && (
                    <div className="chat-actions">
                      {msg.actions.map((action) => (
                        action.href ? (
                          <a key={action.label} className="chat-action" href={action.href}>
                            <Icon name="mail" /> {action.label}
                          </a>
                        ) : (
                          <button key={action.label} type="button" className="chat-action" onClick={handleCopy}>
                            <Icon name="copy" /> {copied ? 'Copied!' : action.label}
                          </button>
                        )
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="chat-msg bot">
                <div className="chat-bubble chat-typing" aria-label="Assistant is typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
          </div>

          {replies.length > 0 && !typing && (
            <div className="chat-replies" aria-label="Suggested replies">
              {replies.map((reply) => (
                <button key={reply} type="button" className="chat-reply" onClick={() => submit(reply)}>
                  {reply}
                </button>
              ))}
            </div>
          )}

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={inputEnabled ? placeholder : 'Pick an option above...'}
              disabled={!inputEnabled || typing}
              aria-label="Type your message"
              autoComplete="off"
              maxLength={300}
            />
            <button
              type="submit"
              className="chat-send"
              aria-label="Send message"
              disabled={!inputEnabled || typing || !draft.trim()}
            >
              <Icon name="send" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
