import { useMemo } from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { Bell, Compass, House, PlusSquare, User } from "lucide-react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import Footer from "./Footer"
import Header from "./Header"
export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()

  const crumbs = useMemo(() => {
    const parts = location.pathname.split("/").filter(Boolean)
    if (parts.length <= 1) {
      return []
    }

    return parts.slice(0, -1).map((part, index) => {
      const href = `/${parts.slice(0, index + 1).join("/")}`
      return {
        href,
        label: part.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
      }
    })
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="w-full min-w-0 pb-20 md:pb-0">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-xs text-muted-foreground">Community Forum Website</p>
          {crumbs.length > 0 && (
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {crumbs.map((crumb, index) => (
                  <BreadcrumbItem key={crumb.href}>
                    <BreadcrumbSeparator />
                    {index === crumbs.length - 1 ? (
                      <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link to={crumb.href}>{crumb.label}</Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          )}
          <Outlet />
        </div>
      </main>
      <Footer />

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t bg-card md:hidden">
        <div className="grid grid-cols-5 gap-1 p-2">
          <Button variant={location.pathname === "/" ? "default" : "ghost"} size="sm" className="h-11 flex-col gap-1" onClick={() => navigate("/")}>
            <House className="h-4 w-4" />
            <span className="text-[10px]">Home</span>
          </Button>
          <Button variant={location.pathname.startsWith("/communities") ? "default" : "ghost"} size="sm" className="h-11 flex-col gap-1" onClick={() => navigate("/communities")}>
            <Compass className="h-4 w-4" />
            <span className="text-[10px]">Communities</span>
          </Button>
          <Button variant="ghost" size="sm" className="h-11 flex-col gap-1" onClick={() => navigate("/r/general/submit")}>
            <PlusSquare className="h-4 w-4" />
            <span className="text-[10px]">Create</span>
          </Button>
          <Button variant={location.pathname.startsWith("/settings") ? "default" : "ghost"} size="sm" className="h-11 flex-col gap-1" onClick={() => navigate("/settings")}>
            <Bell className="h-4 w-4" />
            <span className="text-[10px]">Alerts</span>
          </Button>
          <Button variant={location.pathname.startsWith("/u/") ? "default" : "ghost"} size="sm" className="h-11 flex-col gap-1" onClick={() => navigate("/u/demo_user")}>
            <User className="h-4 w-4" />
            <span className="text-[10px]">Profile</span>
          </Button>
        </div>
      </nav>
    </div>
  )
}