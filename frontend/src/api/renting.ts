import { User } from "@/models/user";


export async function rentSong(songId: number): Promise<{ message: string } | Error> {
    try {
        const response = await fetch('/api/rentals', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'authorization': `Bearer ${localStorage.getItem('Songuser') ? JSON.parse(localStorage.getItem('Songuser') as string).token : ''}`
            },
            body: JSON.stringify({ songId }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to rent song');
        }
        return await response.json() as { message: string };
    } catch (error) {
        console.error('Error renting song:', error);
        return error;
    }
}

export async function toggleWishlist(songId: number, user: User): Promise<{ isInWishlist: boolean } | Error> {
    try {
        const response = await fetch('/api/whitelist/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'authorization': `Bearer ${localStorage.getItem('Songuser') ? JSON.parse(localStorage.getItem('Songuser') as string).token : ''}`
            },
            body: JSON.stringify({ songId: songId, userId: user.user.id }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to toggle wishlist status');
        }
        return await response.json() as { isInWishlist: boolean };
    } catch (error) {
        console.error('Error toggling wishlist status:', error);
        return error;
    }
}