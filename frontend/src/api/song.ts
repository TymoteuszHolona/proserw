
import { Song } from "@/models/song";

export async function getSongs(): Promise<Song[] | Error> {
    try {
        const response = await fetch('/api/songs', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch songs');
        }
        return await response.json() as Song[];
    } catch (error) {
        console.error('Error fetching songs:', error);
        return error;
    }
}

export async function getSongById(id: number): Promise<Song | Error> {
    try {
        const response = await fetch(`/api/songs/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch song details');
        }
        return await response.json() as Song;
    }
    catch (error) {
        console.error('Error fetching song details:', error);
        return error;
    }
}