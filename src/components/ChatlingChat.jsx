import { useEffect } from 'react';

const ChatlingChat = () => {
    useEffect(() => {
        // Check user plan permissions from localStorage
        // The chat should only appear for 'pro' and 'ultimate' users
        const plan = localStorage.getItem('plan');

        // Check if plan is strictly pro or ultimate
        const shouldLoadChat = plan === 'pro' || plan === 'ultimate';

        if (shouldLoadChat) {
            const scriptId = 'chatling-embed-script';

            // Avoid duplicate script injection
            if (!document.getElementById(scriptId)) {
                const script = document.createElement('script');
                script.async = true;
                script.dataset.id = '6847492789';
                script.id = scriptId;
                script.type = 'text/javascript';
                script.src = 'https://chatling.ai/js/embed.js';
                document.body.appendChild(script);
            }
        }
    }, []);

    return null;
};

export default ChatlingChat;
