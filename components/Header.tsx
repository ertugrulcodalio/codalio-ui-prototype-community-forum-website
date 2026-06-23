import { type FormEvent, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "./ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Bell, Menu, PlusSquare, Search } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = searchQuery.trim()
    if (!query) {
      return
    }
    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-sm font-semibold text-foreground sm:text-base">
          ForumSphere
        </Link>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm transition-colors ${isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`
                  }
                >
                  Home
                </NavLink>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <NavLink
                  to="/communities"
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm transition-colors ${isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`
                  }
                >
                  Communities
                </NavLink>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <form onSubmit={handleSearch} className="ml-auto hidden max-w-md flex-1 items-center gap-2 md:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search posts, communities, people"
              className="pl-8"
              aria-label="Search"
            />
          </div>
        </form>

        <Button variant="outline" size="sm" className="hidden md:inline-flex" onClick={() => navigate("/communities")}>
          Communities
        </Button>
        <Button size="sm" className="hidden md:inline-flex" onClick={() => navigate("/r/general/submit")}>
          <PlusSquare className="mr-2 h-4 w-4" />
          Create Post
        </Button>

        <Button variant="ghost" size="icon" className="relative" onClick={() => navigate("/settings")}>
          <Bell className="h-4 w-4" />
          <Badge className="absolute -right-1 -top-1 h-5 min-w-5 justify-center rounded-full p-0 text-[10px]">3</Badge>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-9 w-9 rounded-full p-0">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://pixabay.com/get/gff0eea817a7aa67eb1ca7aff751c8a881e1bb3168a24151b4a69f1ca54d698f902b10980a57bb8c61ae51009db8f7b62c7d86a5740d07775e076097c281a5f1a_640.png" alt="User avatar" />
                <AvatarFallback>FS</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => navigate("/u/demo_user")}>Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate("/settings")}>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="space-y-4">
            <SheetHeader>
              <SheetTitle>Browse ForumSphere</SheetTitle>
            </SheetHeader>
            <form onSubmit={handleSearch} className="space-y-3">
              <Input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search posts, communities, people"
              />
              <Button type="submit" className="w-full">Search</Button>
            </form>
            <div className="grid gap-2">
              <Button variant="outline" onClick={() => navigate("/")}>Home</Button>
              <Button variant="outline" onClick={() => navigate("/communities")}>Communities</Button>
              <Button onClick={() => navigate("/r/general/submit")}>Create Post</Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      {location.pathname === "/" ? null : <div className="h-px w-full bg-border" />}
    </header>
  )
}