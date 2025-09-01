import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Music, Menu, Home, Heart, Clock, User, LogOut } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    navigate("/login");
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: Home },
  ];

  const NavLink = ({ to, children, icon: Icon, mobile = false }: any) => {
    const isActive = location.pathname === to;
    const baseClasses = mobile
      ? "flex items-center gap-3 px-3 py-2 rounded-md transition-colors"
      : "flex items-center gap-2 px-3 py-2 rounded-md transition-colors text-sm font-medium";

    const activeClasses = isActive
      ? "bg-primary text-primary-foreground"
      : "text-muted-foreground hover:text-foreground hover:bg-muted";

    return (
      <Link
        to={to}
        className={`${baseClasses} ${activeClasses}`}
        onClick={() => mobile && setIsMobileMenuOpen(false)}
      >
        <Icon className="h-4 w-4" />
        {children}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-gradient-primary">
                <Music className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Song Rental</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink key={item.path} to={item.path} icon={item.icon}>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* User Menu */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <User className="h-4 w-4" />
                Profile
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>

              {/* Mobile Menu Trigger */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="md:hidden"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <div className="flex flex-col h-full">
                    {/* Mobile Logo */}
                    <div className="flex items-center gap-2 pb-6 border-b border-border">
                      <div className="p-2 rounded-full bg-gradient-primary">
                        <Music className="h-6 w-6 text-white" />
                      </div>
                      <span className="text-xl font-bold text-foreground">Song Rental</span>
                    </div>

                    {/* Mobile Navigation */}
                    <nav className="flex flex-col gap-2 py-6 flex-1">
                      {navItems.map((item) => (
                        <NavLink key={item.path} to={item.path} icon={item.icon} mobile>
                          {item.label}
                        </NavLink>
                      ))}
                    </nav>

                    {/* Mobile User Actions */}
                    <div className="border-t border-border pt-6 space-y-2">
                      <Button
                        variant="ghost"
                        className="w-full justify-start gap-3"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          // TODO: Navigate to profile
                        }}
                      >
                        <User className="h-4 w-4" />
                        Profile
                      </Button>

                      <Button
                        variant="ghost"
                        className="w-full justify-start gap-3 text-destructive hover:text-destructive"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          handleLogout();
                        }}
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-full bg-gradient-primary">
                  <Music className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold text-foreground">Song Rental</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Discover and rent your favorite songs from our vast collection.
                Build your perfect playlist today.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <div className="space-y-2 text-sm">
                <Link to="/dashboard" className="block text-muted-foreground hover:text-foreground">
                  Browse Songs
                </Link>
                <Link to="/rentals" className="block text-muted-foreground hover:text-foreground">
                  My Rentals
                </Link>
                <Link to="/wishlist" className="block text-muted-foreground hover:text-foreground">
                  Wishlist
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <div className="space-y-2 text-sm">
                <Link to="#" className="block text-muted-foreground hover:text-foreground">
                  Help Center
                </Link>
                <Link to="#" className="block text-muted-foreground hover:text-foreground">
                  Contact Us
                </Link>
                <Link to="#" className="block text-muted-foreground hover:text-foreground">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 Song Rental. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;