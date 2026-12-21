import type { APIRoute } from 'astro';
import tarif from '../data/tarif.json';

/**
 * Katalog tarif publik untuk agen/A2A.
 * Sumber tunggal tetap src/data/tarif.json, jadi endpoint ini selalu ikut
 * terbarui saat build tanpa perlu menyalin data secara manual.
 */
export const GET: APIRoute = () => {
  return new Response(JSON.stringify(tarif, null, 2) + '\n', {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
