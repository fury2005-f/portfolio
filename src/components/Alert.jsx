const Alert = ({ type, text }) => {
    const failed = type === "danger";

    return (
        <div
            role={failed ? "alert" : "status"}
            aria-atomic="true"
            className="pointer-events-none fixed inset-x-5 bottom-5 z-50 ml-auto max-w-sm rounded-card border border-rule-2 bg-paper-3 p-5 text-left text-ink shadow-card"
        >
            <p className={`mb-1 text-sm font-semibold ${failed ? "text-ink" : "text-accent"}`}>
                {failed ? "Failed" : "Success"}
            </p>
            <p className="text-base leading-[1.6]">{text}</p>
        </div>
    );
};

export default Alert;
