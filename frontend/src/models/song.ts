

export interface Song {
    id: number;
    title: string;
    artist: string;
    album: string;
    genre: string;
    durationSec: number;
    coverArt: string;
    isRented: boolean;
    isInWishlist: boolean;
}