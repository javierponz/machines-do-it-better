// The brief a visitor's own AI assistant reads, built from src/lib/brief.mjs (served as /agente.md).
import type { APIRoute } from 'astro';
import { brief } from '../lib/brief.mjs';

export const GET: APIRoute = () => new Response(brief('es'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
