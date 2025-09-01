import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import { Heart, Play, Trash2, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const navigate = useNavigate();

  const [wishlistItems, setWishlistItems] = useState([
    {
      id: "1",
      title: "Stairway to Heaven",
      artist: "Led Zeppelin",
      album: "Led Zeppelin IV",
      genre: "Rock",
      duration: "8:02",
      rentalPrice: "$3.99",
      coverArt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop"
    },
    {
      id: "2",
      title: "Billie Jean",
      artist: "Michael Jackson",
      album: "Thriller",
      genre: "Pop",
      duration: "4:54",
      rentalPrice: "$2.99",
      coverArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop"
    },
    {
      id: "3",
      title: "Sweet Child O' Mine",
      artist: "Guns N' Roses",
      album: "Appetite for Destruction",
      genre: "Rock",
      duration: "5:03",
      rentalPrice: "$3.49",
      coverArt: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop"
    }
  ]);

  const handleRemoveFromWishlist = (songId: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== songId));
    console.log("Removing from wishlist:", songId);
  };

  const handleRentSong = (songId: string) => {
    console.log("Renting song:", songId);
    handleRemoveFromWishlist(songId);
  };

  const handleViewDetails = (songId: string) => {
    navigate(`/song/${songId}`);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Heart className="h-8 w-8 text-red-500 fill-current" />
            My Wishlist
          </h1>
          <p className="text-muted-foreground">Songs you want to rent later</p>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid gap-4">
            {wishlistItems.map((song) => (
              <Card
                key={song.id}
                className="bg-gradient-to-br from-background to-muted/20 border-muted hover:shadow-lg transition-all duration-300 cursor-pointer group"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    {/* Album Art */}
                    <div
                      className="relative group-hover:scale-105 transition-transform duration-300"
                      onClick={() => handleViewDetails(song.id)}
                    >
                      <img
                        src={song.coverArt}
                        alt={`${song.title} cover`}
                        className="w-20 h-20 rounded-lg object-cover shadow-md"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                        <Play className="h-6 w-6 text-white" />
                      </div>
                    </div>

                    {/* Song Info */}
                    <div
                      className="flex-1 min-w-0 cursor-pointer"
                      onClick={() => handleViewDetails(song.id)}
                    >
                      <h3 className="font-semibold text-foreground truncate text-lg group-hover:text-primary transition-colors">
                        {song.title}
                      </h3>
                      <p className="text-muted-foreground truncate">{song.artist}</p>
                      <p className="text-sm text-muted-foreground truncate">{song.album}</p>

                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                          {song.genre}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{song.duration}</span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{song.rentalPrice}</p>
                      <p className="text-xs text-muted-foreground">rental price</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-2">
                      <Button
                        size="sm"
                        onClick={() => handleRentSong(song.id)}
                        className="bg-gradient-primary hover:bg-gradient-primary/90 text-white shadow-md"
                      >
                        <ShoppingCart className="mr-1 h-3 w-3" />
                        Rent
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemoveFromWishlist(song.id)}
                        className="hover:bg-destructive hover:text-destructive-foreground border-muted"
                      >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-gradient-to-br from-background to-muted/20 border-muted">
            <CardContent className="p-12 text-center">
              <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
              <h3 className="text-xl font-medium text-foreground mb-3">Your Wishlist is Empty</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Add songs to your wishlist by clicking the heart icon on any song you'd like to rent later.
              </p>
              <Button
                onClick={() => navigate("/dashboard")}
                className="bg-gradient-primary hover:bg-gradient-primary/90 text-white shadow-lg"
              >
                Browse Songs
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default Wishlist;