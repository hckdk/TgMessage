class Bot {
    // chat_id sign key
    key;
    //Bot Token
    token;

    constructor(env) {
        this.token = env.token;
        this.key = env.sign_key ?? 'abc';
    }

    async request(method, data) {
        const url = `https://api.telegram.org/bot${this.token}/${method}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        return await response.json();
    }

    async sendMessage(data) {
        return this.request('sendMessage', data);
    }

    async setWebHook(data) {
        return this.request('setWebhook', data);
    }

    encryption(chat_id) {
        const bytes = new TextEncoder().encode(this.key + chat_id);
        let binary = '';
        bytes.forEach(b => binary += String.fromCharCode(b));
        return btoa(binary);
    }

    decryption(text) {
        const binary = atob(text);
        const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
        return new TextDecoder().decode(bytes).substring(this.key.length);
    }
}

export default Bot;
