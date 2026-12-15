import { useState } from "react";
import { Check, Copy } from "lucide-react";

const CopyEmailButton = () => {
    const [copied, setCopied] = useState(false);
    const email = "bharath2s005@gmail.com";

    const copyEmail = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 3000);
    };

    return (
        <button
            type="button"
            onClick={copyEmail}
            className="btn btn--secondary min-h-[44px] gap-2 text-sm active:bg-paper-3"
            disabled={copied}
        >
            <span aria-live="polite" aria-atomic="true">
                {copied ? (
                    <span key="copied" className="flex items-center gap-2 text-accent">
                        <Check aria-hidden="true" className="size-4" />
                        Email copied!
                    </span>
                ) : (
                    <span key="copy" className="flex items-center gap-2">
                        <Copy aria-hidden="true" className="size-4" />
                        Copy email address
                    </span>
                )}
            </span>
        </button>
    );
};

export default CopyEmailButton;
