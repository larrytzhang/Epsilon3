import '@testing-library/jest-dom';

/**
 * Stub the API key so modules that read it at import time don't blow up.
 * Tests that exercise auth behavior should override this in their own setup.
 */
process.env.ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY ?? 'test-key';
