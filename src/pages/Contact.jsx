import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ValidationError, useForm } from '@formspree/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLocationDot, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import styles from './Contact.module.css';

const contactLinks = [
    {
        label: 'Email',
        value: 'gaganbabu1203@gmail.com',
        href: 'mailto:gaganbabu1203@gmail.com',
        icon: faEnvelope,
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/gagan-babu-7a982b2b1',
        href: 'https://linkedin.com/in/gagan-babu-7a982b2b1',
        icon: faLinkedinIn,
        external: true,
    },
    {
        label: 'GitHub',
        value: 'github.com/GaganBabu1',
        href: 'https://github.com/GaganBabu1',
        icon: faGithub,
        external: true,
    },
];

function Contact() {
    const [state, handleSubmit] = useForm('mpqvyawj');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        document.title = 'Contact | Gagan Babu Portfolio';
    }, []);

    return (
        <main className={styles.page}>
            <header className={styles.pageHeader}>
                <p className={styles.eyebrow}>Contact</p>
                <h1 className={`${styles.title} dark:text-[#f5f5f4]`}>
                    {state.succeeded ? 'Thanks for reaching out.' : 'Get in Touch.'}
                </h1>
                <p className={`${styles.lead} dark:text-[#a8a29e]`}>
                    Have a project in mind, an opportunity, or just want to say hello? Drop a
                    message or reach out directly.
                </p>
            </header>

            {state.succeeded ? (
                <section className={styles.successCard} aria-live="polite">
                    <p className={styles.successEyebrow}>Message sent</p>
                    <h2 className={styles.successTitle}>Thank you, {name}.</h2>
                    <p className={styles.successText}>
                        Your message was sent successfully. I&apos;ll reply at {email} soon.
                    </p>
                    <Link className={styles.returnLink} to="/">Return home</Link>
                </section>
            ) : (
                <div className={styles.contentGrid}>
                    <aside className={styles.contactInfo} aria-label="Direct contact information">
                        <span className={styles.availability}>
                            <span className={styles.availabilityDot} aria-hidden="true" />
                            Available for Roles
                        </span>

                        <div className={styles.location}>
                            <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                            <div>
                                <h2 className={`${styles.locationTitle} dark:text-[#f5f5f4]`}>
                                    Based in Bengaluru, India
                                </h2>
                                <p className={`${styles.locationText} dark:text-[#a8a29e]`}>
                                    Open to full-stack software engineering opportunities, hybrid or remote.
                                </p>
                            </div>
                        </div>

                        <div className={styles.directLinks}>
                            {contactLinks.map((link) => (
                                <div className={styles.contactLinkRow} key={link.label}>
                                    <FontAwesomeIcon
                                        className={styles.contactIcon}
                                        icon={link.icon}
                                        aria-hidden="true"
                                    />
                                    <div className={styles.contactLinkCopy}>
                                        <span className={styles.contactLabel}>{link.label}</span>
                                        <a
                                            className={styles.contactLink}
                                            href={link.href}
                                            target={link.external ? '_blank' : undefined}
                                            rel={link.external ? 'noreferrer' : undefined}
                                        >
                                            {link.value}
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <p className={`${styles.footerNote} dark:text-[#a8a29e]`}>
                            Typically responds within 24 hours. Looking forward to discussing
                            software engineering, Java, MERN stack, or AI development.
                        </p>
                    </aside>

                    <section className={`${styles.formCard} dark:bg-[#1c1b19] dark:border-[#292524]`} aria-labelledby="form-title">
                        <h2 id="form-title" className={`${styles.formTitle} dark:text-[#f5f5f4]`}>
                            Send a Message
                        </h2>

                        <form className={styles.form} onSubmit={handleSubmit}>
                            <div className={styles.field}>
                                <label className={styles.label} htmlFor="name">Name</label>
                                <input
                                    className={styles.input}
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    placeholder="Your Name"
                                    required
                                />
                            </div>

                            <div className={styles.field}>
                                <label className={styles.label} htmlFor="email">Email</label>
                                <input
                                    className={styles.input}
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="your.email@example.com"
                                    required
                                />
                                <ValidationError prefix="Email" field="email" errors={state.errors} />
                            </div>

                            <div className={styles.field}>
                                <label className={styles.label} htmlFor="message">Message</label>
                                <textarea
                                    className={styles.textarea}
                                    id="message"
                                    name="message"
                                    value={message}
                                    onChange={(event) => setMessage(event.target.value)}
                                    placeholder="Write your message here..."
                                    required
                                />
                                <ValidationError prefix="Message" field="message" errors={state.errors} />
                            </div>

                            <ValidationError errors={state.errors} />

                            <button className={styles.submitButton} type="submit" disabled={state.submitting}>
                                {state.submitting ? 'Sending...' : 'Send Message'}
                                {!state.submitting && (
                                    <FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" />
                                )}
                            </button>
                        </form>
                    </section>
                </div>
            )}
        </main>
    );
}

export default Contact;
