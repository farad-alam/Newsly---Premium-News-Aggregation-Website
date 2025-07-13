import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbLink,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { AppSidebar } from "@/components/app-sidebar";
import { LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import Navbar1 from "@/layout/Navbar";

const AdminLayoutContent = () => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { isCollapsed } = useSidebar();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <SidebarInset>
      <header className="flex h-16 items-center border-b px-4">
        <SidebarTrigger />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        {/* <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/admin">Admin</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {location.pathname.split("/").pop()}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb> */}
        <div className="ml-auto flex items-center gap-4">
          <Navbar1></Navbar1>
        </div>
      </header>

      <main
        className={cn(
          "transition-all duration-300 p-4",
          isCollapsed ? "ml-0" : "ml-0"
        )}
      >
        <Outlet />
      </main>
    </SidebarInset>
  );
};

export default function AdminLayout() {
  return (
    <>
   
      <SidebarProvider>
        <AppSidebar />
        <AdminLayoutContent />
      </SidebarProvider>
    </>
  );
}
