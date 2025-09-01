import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Layout from "@/components/Layout";
import SongCard from "@/components/SongCard";
import { Search, Filter } from "lucide-react";
import heroImage from "@/assets/hero-music.jpg";
import { Song } from "@/models/song";
import { getSongs } from "@/api/song";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [songs, setSongs] = useState<Song[] | null>(null);
  const [genres, setGenres] = useState<string[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await getSongs();
        if (response instanceof Error) {
          toast({
            title: 'Error',
            description: response.message || 'Failed to fetch songs',
            variant: 'destructive',
          });
          return;
        }
        setSongs(response);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'An unexpected error occurred.',
          variant: 'destructive',
        });
        console.error('Error fetching songs:', error);
      }
    };
    fetchSongs();
  }, []);

  useEffect(() => {
    if (songs) {
      let genres = Array.from(new Set(songs.map(song => song.genre)));
      genres.unshift("all");
      setGenres(genres);
    }
  }, [songs]);

  const filteredSongs = songs?.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "all" || song.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <Layout>
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-primary via-primary to-primary-glow overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl font-bold mb-4 animate-pulse-glow">
              Discover Amazing Music
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Rent your favorite songs and build your perfect playlist. From classic rock to modern pop,
              we have everything you need.
            </p>
            <Button size="lg" variant="hero" className="shadow-2xl">
              Start Exploring
            </Button>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search songs, artists, or albums..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background border-muted focus:border-primary"
            />
          </div>

          <div className="flex gap-3">
            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger className="w-40 bg-background border-muted">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Genre" />
              </SelectTrigger>
              <SelectContent>
                {genres.map(genre => (
                  <SelectItem key={genre} value={genre}>
                    {genre === "all" ? "All Genres" : genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40 bg-background border-muted">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="recent">Recently Added</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="alphabetical">A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Songs Grid */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {searchQuery ? `Search Results (${filteredSongs?.length})` : "Featured Songs"}
          </h2>

          {filteredSongs?.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSongs?.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium text-foreground mb-2">No songs found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms or filters
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;