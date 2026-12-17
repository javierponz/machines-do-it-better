// The brief a visitor's own AI assistant reads, built from src/lib/brief.mjs (served as /agent.md).
import type { APIRoute } from 'astro';
import { brief } from '../lib/brief.mjs';

export const GET: APIRoute = () => new Response(brief('en'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
