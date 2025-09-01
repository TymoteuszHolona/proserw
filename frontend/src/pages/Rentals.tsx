import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import { Clock, Calendar, RotateCcw } from "lucide-react";

const Rentals = () => {
  const [rentals, setRentals] = useState([
    {
      id: "1",
      title: "Bohemian Rhapsody",
      artist: "Queen",
      rentalDate: "2024-01-15",
      expiryDate: "2024-01-22",
      status: "active",
      coverArt: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop"
    },
    {
      id: "2",
      title: "Imagine",
      artist: "John Lennon",
      rentalDate: "2024-01-10",
      expiryDate: "2024-01-17",
      status: "expired",
      coverArt: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop"
    },
    {
      id: "3",
      title: "Hotel California",
      artist: "Eagles",
      rentalDate: "2024-01-18",
      expiryDate: "2024-01-25",
      status: "active",
      coverArt: "https://images.unsplash.com/photo-1586090884568-a677b0d31729?w=100&h=100&fit=crop"
    }
  ]);

  const handleReturn = (rentalId: string) => {
    // TODO: Implement return API call
    setRentals(prev => prev.filter(rental => rental.id !== rentalId));
    console.log("Returning rental:", rentalId);
  };

  const activeRentals = rentals.filter(rental => rental.status === "active");
  const expiredRentals = rentals.filter(rental => rental.status === "expired");

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  const getDaysRemaining = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const RentalCard = ({ rental, isExpired = false }: { rental: any; isExpired?: boolean }) => (
    <Card className={`bg-gradient-to-br from-background to-muted/20 border-muted hover:shadow-lg transition-all duration-300 ${isExpired ? 'opacity-75' : ''}`}>
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <img
            src={rental.coverArt}
            alt={`${rental.title} cover`}
            className="w-16 h-16 rounded-lg object-cover shadow-md"
          />

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">{rental.title}</h3>
            <p className="text-sm text-muted-foreground truncate">{rental.artist}</p>

            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>Rented: {formatDate(rental.rentalDate)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>Expires: {formatDate(rental.expiryDate)}</span>
              </div>
            </div>

            {!isExpired && (
              <div className="mt-2">
                <Badge variant={getDaysRemaining(rental.expiryDate) <= 2 ? "destructive" : "secondary"}>
                  {getDaysRemaining(rental.expiryDate)} days left
                </Badge>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            {!isExpired && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReturn(rental.id)}
                className="hover:bg-destructive hover:text-destructive-foreground"
              >
                <RotateCcw className="mr-1 h-3 w-3" />
                Return
              </Button>
            )}
            {isExpired && (
              <Badge variant="destructive">Expired</Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Rentals</h1>
          <p className="text-muted-foreground">Manage your rented songs</p>
        </div>

        {/* Active Rentals */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Active Rentals ({activeRentals.length})
          </h2>

          {activeRentals.length > 0 ? (
            <div className="grid gap-4">
              {activeRentals.map((rental) => (
                <RentalCard key={rental.id} rental={rental} />
              ))}
            </div>
          ) : (
            <Card className="bg-gradient-to-br from-background to-muted/20 border-muted">
              <CardContent className="p-8 text-center">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No Active Rentals</h3>
                <p className="text-muted-foreground">You don't have any songs rented right now.</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Expired Rentals */}
        {expiredRentals.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <RotateCcw className="h-5 w-5 text-muted-foreground" />
              Expired Rentals ({expiredRentals.length})
            </h2>

            <div className="grid gap-4">
              {expiredRentals.map((rental) => (
                <RentalCard key={rental.id} rental={rental} isExpired />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Rentals;