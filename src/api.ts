import type { Meeting } from './mockData'

export async function fetchMeetings(): Promise<Meeting[]> {
const res = await fetch(import.meta.env.VITE_GET_URL);
if (!res.ok) throw new Error(`Flow returned ${res.status}`)
return res.json();
}