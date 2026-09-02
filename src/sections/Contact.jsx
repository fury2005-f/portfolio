import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, Mail } from "lucide-react";
import Alert from "../components/Alert";
import CopyEmailButton from "../components/CopyEmailButton";
import { Particles } from "../components/Particles";

const OWNER_EMAIL = "bharath2s005@gmail.com";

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
    const [showAlert, setShowAlert] = useState(false);
    const [alertType, setAlertType] = useState("success");
    const [alertMessage, setAlertMessage] = useState("");

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value})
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
                color={'#fff'}
                refresh
            />
            {showAlert && <Alert type={alertType} text={alertMessage} />}
            <div className="flex flex-col items-center justify-center w-full max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-black relative z-10">
                <div className="flex flex-col items-start w-full gap-5 mb-10">
                    <h2 className="text-heading">
                        Let's Talk
                    </h2>
                    <p className="font-normal text-neutral-400">
                        Have an internship, a project, or a role in mind? I'm open to full-stack, backend, and ML work. Drop a message and I'll get back to you.
                    </p>
                </div>
                <form className="w-full" onSubmit={handleSubmit}>
                    <div className="mb-5">
                        <label htmlFor="name" className="block mb-2 text-sm font-medium text-white">Full Name</label>
                        <input id="name" name="name" type="text" className="field-input field-input-focus" placeholder="John Doe" required autoComplete="name" value={formData.name} onChange={handleChange}/>
                    </div>
                    <div className="mb-5">
                        <label htmlFor="email" className="block mb-2 text-sm font-medium text-white">Email</label>
                        <input id="email" name="email" type="email" className="field-input field-input-focus" placeholder="johndoe@email.com" required autoComplete="email" value={formData.email} onChange={handleChange}/>
                    </div>
                    <div className="mb-5">
                        <label htmlFor="message" className="block mb-2 text-sm font-medium text-white">Message</label>
                        <textarea id="message" name="message" type="text" rows="4" className="field-input field-input-focus" placeholder="Share your thoughts..." required autoComplete="message" value={formData.message} onChange={handleChange}/>
                    </div>
                    <button type="submit" disabled={isLoading} className="w-full flex items-center justify-center gap-2 px-1 py-3 text-lg text-center rounded-md cursor-pointer bg-radial from-sand to-sun hover-animation disabled:opacity-70 disabled:cursor-not-allowed">
                        {isLoading ? "Sending..." : (
                            <>
                                Send <Send className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </form>

                <div className="flex items-center w-full gap-3 my-6">
                    <div className="flex-1 h-px bg-white/10" />
                    <span className="text-xs text-neutral-500 uppercase tracking-wide">or reach me directly</span>
                    <div className="flex-1 h-px bg-white/10" />
                </div>

                <div className="flex flex-col items-center w-full gap-3 sm:flex-row sm:justify-center">
                    <CopyEmailButton />
                    <a
                        href={`mailto:${OWNER_EMAIL}`}
                        className="relative flex items-center justify-center gap-2 px-1 py-4 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer hover-animation"
                    >
                        <Mail className="w-4 h-4" />
                        Open Mail App
                    </a>
                </div>
            </div>
        </section>
    )
};

export default Contact;
