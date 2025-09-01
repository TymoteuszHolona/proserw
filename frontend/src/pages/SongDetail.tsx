import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import { ArrowLeft, Play, Heart, Clock, User, Calendar, BadgePlus } from "lucide-react";
import { Song } from "@/models/song";
import { useEffect, useState } from "react";
import { getSongById } from "@/api/song";
import { useToast } from "@/hooks/use-toast";
import { rentSong, toggleWishlist } from "@/api/renting";
import { userInfo } from "os";
import { useAuth } from "@/context/auth-context";

const SongDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [song, setSong] = useState<Song | null>(null);
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const fetchSongDetails = async () => {
      try {
        const response = await getSongById(Number(id));
        if (response instanceof Error) {
          toast({
            title: "Error",
            description: response.message || "Failed to fetch song details",
            variant: "destructive",
          });
          return;
        }
        setSong(response);
      } catch (error) {
        toast({
          title: "Error",
          description: "An unexpected error occurred.",
          variant: "destructive",
        });
        console.error("Error fetching song details:", error);
      }
    };
    fetchSongDetails();
  }, [id]);

  const handleRent = () => {
    const res = rentSong(song!.id);
    if (res instanceof Error) {
      toast({
        title: "Error",
        description: res.message || "Failed to rent song",
        variant: "destructive",
      });
      return;
    }
    setSong(prev => prev ? { ...prev, isRented: true } : prev);
    console.log("Renting song:", song.id);
  };

  const handleToggleWishlist = () => {
    const res = toggleWishlist(song!.id, user);
    if (res instanceof Error) {
      toast({
        title: "Error",
        description: res.message || "Failed to update wishlist",
        variant: "destructive",
      });
      return;
    }
    setSong(prev => prev ? { ...prev, isInWishlist: !prev.isInWishlist } : prev);
    console.log("Toggle wishlist for song:", song.id);
  };

  if (!song) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-6 hover:bg-muted"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <p>Loading song details...</p>
        </div>
      </Layout>
    );
  }
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 hover:bg-muted"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <Card className="max-w-4xl mx-auto bg-gradient-to-br from-background to-muted/20 border-muted">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Album Art */}
              <div className="space-y-4">
                <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={song.coverArt ? song.coverArt : 'https://static.vecteezy.com/system/resources/previews/002/249/673/non_2x/music-note-icon-song-melody-tune-flat-symbol-free-vector.jpg'}
                    alt={`${song.title} cover`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-row gap-3">
                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleToggleWishlist}
                      className="hover:bg-accent"
                    >
                      <Heart className={`h-4 w-4 ${song.isInWishlist ? 'fill-current text-red-500' : ''}`} />
                    </Button>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleRent}
                      className="hover:bg-accent"
                    >
                      <BadgePlus className={`h-4 w-4 ${song.isRented ? 'fill-current text-red-500' : ''}`} />
                    </Button>
                  </div>
                </div>
              </div>


              {/* Song Details */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-4xl font-bold text-foreground mb-2">
                    {song.title}
                  </h1>
                  <p className="text-2xl text-muted-foreground mb-4">
                    by {song.artist}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                      {song.genre}
                    </Badge>
                    <Badge variant="outline">
                      <Clock className="mr-1 h-3 w-3" />
                      {song.durationSec}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span className="font-medium">Album:</span>
                    <span>{song.album}</span>
                  </div>


                </div>

              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default SongDetail;