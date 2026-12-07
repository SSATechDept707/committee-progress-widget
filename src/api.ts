import type { Meeting } from './dataType'


//Get meetings
export async function fetchMeetings(): Promise<Meeting[]> {
const res = await fetch(import.meta.env.VITE_GET_URL);

if (!res.ok) throw new Error(`Flow returned ${res.status}`)
return res.json();
}

type ProgressUpdate = {
    id: number;
    completed: string;
    draftMinutes: string;
    finalMinutes: string;
};

export async function updateMeetingProgress(data: ProgressUpdate) {
    const res = await fetch(import.meta.env.VITE_POST_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error(`Flow returned ${res.status}`);
}