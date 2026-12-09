// Central place for all environment variables.
// Vite exposes only variables prefixed with VITE_ to client code (see .env.example).
// Note: these values are bundled into the client build, so never put secrets here.

const required = (name) => {
    const value = import.meta.env[name];
    if (value === undefined || value === '') {
        throw new Error(`Missing required environment variable ${name}. Copy .env.example to .env and fill it in.`);
    }
    return value;
};

const number = (name, fallback) => {
    const raw = import.meta.env[name];
    if (raw === undefined || raw === '') {
        return fallback;
    }
    const value = Number(raw);
    if (!Number.isFinite(value) || value <= 0) {
        throw new Error(`Environment variable ${name} must be a positive number, got "${raw}".`);
    }
    return value;
};

const env = Object.freeze({
    apiBaseUrl: required('VITE_API_BASE_URL'),
    pollingInterval: number('VITE_POLLING_INTERVAL', 10000),
});

export default env;
