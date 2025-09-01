import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Play, Clock, ShoppingCart } from "lucide-react";
import { Song } from "@/models/song";

interface SongCardProps {
  song: Song;
}

const SongCard = ({ song }: SongCardProps) => {
  const navigate = useNavigate();
  const [isInWishlist, setIsInWishlist] = useState(song.isInWishlist);
  const [isRented, setIsRented] = useState(song.isRented);

  const handleRent = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRented(true);
    console.log("Renting song:", song.id);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsInWishlist(!isInWishlist);
    console.log("Toggle wishlist for song:", song.id);
  };

  const handleCardClick = () => {
    navigate(`/song/${song.id}`);
  };

  return (
    <Card
      className="group bg-gradient-to-br from-background to-muted/20 border-muted hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
      onClick={handleCardClick}
    >
      <CardContent className="p-0">
        {/* Album Art Container */}
        <div className="relative aspect-square overflow-hidden rounded-t-lg">
          <img
            src={song.coverArt ? song.coverArt : 'https://static.vecteezy.com/system/resources/previews/002/249/673/non_2x/music-note-icon-song-melody-tune-flat-symbol-free-vector.jpg'}
            alt={`${song.title} cover`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />

          {/* Overlay with Play Button */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm">
              <Play className="h-6 w-6 text-white" />
            </div>
          </div>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black/70 transition-colors"
            onClick={handleToggleWishlist}
          >
            <Heart
              className={`h-4 w-4 ${isInWishlist ? 'fill-current text-red-500' : 'text-white'}`}
            />
          </Button>

          {/* Duration Badge */}
          <Badge
            variant="secondary"
            className="absolute bottom-2 left-2 bg-black/70 text-white border-none"
          >
            <Clock className="h-3 w-3 mr-1" />
            {song.durationSec}
          </Badge>
        </div>

        {/* Song Info */}
        <div className="p-4">
          <div className="mb-2">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {song.title}
            </h3>
            <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
            <p className="text-xs text-muted-foreground truncate">{song.album}</p>
          </div>

          <Button
            className={`w-full ${isRented
              ? 'bg-muted text-muted-foreground cursor-not-allowed'
              : 'bg-gradient-primary hover:bg-gradient-primary/90 text-white shadow-lg hover:shadow-xl'
              } transition-all duration-300`}
            onClick={handleRent}
            disabled={isRented}
          >
            {isRented ? (
              <>
                <Clock className="mr-2 h-4 w-4" />
                Rented
              </>
            ) : (
              <>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Rent Now
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SongCard;