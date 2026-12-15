import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, Mail } from "lucide-react";
import Alert from "../components/Alert";
import CopyEmailButton from "../components/CopyEmailButton";
import { Particles } from "../components/Particles";

const OWNER_EMAIL = "bharath2s005@gmail.com";

const fieldClass = "block w-full min-h-[44px] rounded-card border border-rule-2 bg-paper px-4 py-3 text-base text-ink placeholder:text-muted focus:outline-2 focus:outline-offset-2 focus:outline-accent active:border-accent";

function FieldError({ name, errors }) {
    return errors[name] ? (
        <p id={`${name}-error`} className="mt-2 text-sm text-accent">
            {errors[name]}
        </p>
    ) : null;
}

const EMAILJS_CONFIGURED = Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
);

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const updateError = ({ target }) => {
        const { name, validationMessage } = target;
        setErrors(previous => ({ ...previous, [name]: validationMessage }));
    };
    const [showAlert, setShowAlert] = useState(false);
    const [alertType, setAlertType] = useState("success");
    const [alertMessage, setAlertMessage] = useState("");

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
        if (errors[e.target.name]) updateError(e);
    };

    const showAlertMessage = (type, message) => {
        setAlertType(type);
        setAlertMessage(message);
        setShowAlert(true);
        setTimeout(() => {
            setShowAlert(false);
        }, 5000);
    }

    // Fallback so a message can always reach me, even without EmailJS configured
    const openMailClient = () => {
        const subject = encodeURIComponent(`Portfolio message from ${formData.name || "a visitor"}`);
        const body = encodeURIComponent(
            `${formData.message}\n\n— ${formData.name}${formData.email ? ` (${formData.email})` : ""}`
        );
        window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        if (!EMAILJS_CONFIGURED) {
            setIsLoading(false);
            openMailClient();
            showAlertMessage("success", "Opening your email app so you can send this message directly.");
            setFormData({name: "", email: "", message: ""});
            return;
        }

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            setIsLoading(false);
            showAlertMessage("success", "Your message has been sent successfully!");
            setFormData({name: "", email: "", message: ""});
        } catch (error) {
            setIsLoading(false);
            console.error("Error sending:", error);
            openMailClient();
            showAlertMessage("danger", "Something went wrong. Opening your email app instead.");
        }
    };

    return (
        <section className="relative flex items-center c-space section-spacing">
            <Particles
                className="absolute inset-0 -z-50 pointer-events-none"
                quantity={100}
                ease={80}
                refresh
            />
            {showAlert && <Alert type={alertType} text={alertMessage} />}
            <div className="well relative z-10 mx-auto w-full min-w-0 max-w-xl p-5 text-left sm:p-8">
                <div className="mb-8">
                    <h2 className="text-heading text-ink">
                        Let’s Talk
                    </h2>
                    <p className="mt-4 text-base leading-[1.6] text-ink-2">
                        Have an internship, a project, or a role in mind? I’m open to full-stack, backend, and ML work. Drop a message and I’ll get back to you.
                    </p>
                </div>
                <form onSubmit={handleSubmit} onInvalid={updateError}>
                    <div className="mb-5">
                        <label htmlFor="name" className="mb-2 block text-sm text-muted">Full name</label>
                        <input id="name" name="name" type="text" className={fieldClass}
                            aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}
                            placeholder="John Doe" required autoComplete="name" value={formData.name} onChange={handleChange} />
                        <FieldError name="name" errors={errors} />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="email" className="mb-2 block text-sm text-muted">Email</label>
                        <input id="email" name="email" type="email" className={fieldClass}
                            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
                            placeholder="johndoe@email.com" required autoComplete="email" value={formData.email} onChange={handleChange} />
                        <FieldError name="email" errors={errors} />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="message" className="mb-2 block text-sm text-muted">Message</label>
                        <textarea id="message" name="message" rows="4" className={`${fieldClass} resize-y`}
                            aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
                            placeholder="Share your thoughts..." required autoComplete="message" value={formData.message} onChange={handleChange} />
                        <FieldError name="message" errors={errors} />
                    </div>
                    <button type="submit" disabled={isLoading} className="btn btn--primary w-full gap-2 active:opacity-90 disabled:cursor-not-allowed">
                        {isLoading ? "Sending..." : (
                            <>
                                Send <Send aria-hidden="true" className="size-4" />
                            </>
                        )}
                    </button>
                </form>

                <div className="flex items-center w-full gap-3 my-6">
                    <div className="h-px flex-1 bg-rule" />
                    <span className="text-sm text-muted">Or reach me directly</span>
                    <div className="h-px flex-1 bg-rule" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <CopyEmailButton />
                    <a
                        href={`mailto:${OWNER_EMAIL}`}
                        className="btn btn--secondary gap-2 text-sm active:bg-paper-3"
                    >
                        <Mail aria-hidden="true" className="size-4" />
                        Open mail app
                    </a>
                </div>
            </div>
        </section>
    )
};

export default Contact;
