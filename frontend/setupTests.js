import '@testing-library/jest-dom';
import { TextEncoder } from 'node:util';

// React Router v7 uses TextEncoder, which Jest's jsdom does not expose.
globalThis.TextEncoder ??= TextEncoder;
