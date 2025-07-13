import * as React from "react";

import { SearchForm } from "@/components/search-form";
import { VersionSwitcher } from "@/components/version-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

// This is sample data.
const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "All Users", href: "/admin/alluser", icon: Users },
  { name: "All Articles", href: "/admin/allarticles", icon: FileText },
  { name: "Add Publisher", href: "/admin/add-publishers", icon: Building2 },
];

export function AppSidebar({ ...props }) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}

        {navItems.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton asChild isActive={item.isActive}>
              <a href={item.url}>{item.title}</a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

// import { useSidebar } from "@/components/ui/sidebar";
// import { LayoutDashboard, Users, FileText, Building2 } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";
// import { cn } from "@/lib/utils";

// // const navItems = [
// //   { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
// //   { name: "All Users", href: "/admin/alluser", icon: Users },
// //   { name: "All Articles", href: "/admin/allarticles", icon: FileText },
// //   { name: "Add Publisher", href: "/admin/add-publishers", icon: Building2 },
// // ];

// export function AppSidebar() {
//   const location = useLocation();
//   const { isCollapsed } = useSidebar();

//   return (
//     <aside
//       data-state={isCollapsed ? "collapsed" : "open"}
//       className={cn(
//         "group/sidebar fixed inset-y-0 left-0 z-40 h-full border-r bg-card transition-all duration-300",
//         isCollapsed ? "w-16" : "w-64"
//       )}
//     >
//       <div className="h-16 flex items-center justify-center border-b px-4">
//         {!isCollapsed && <h1 className="text-lg font-bold">Admin Panel</h1>}
//         {isCollapsed && <span className="text-lg font-bold">A</span>}
//       </div>
//       <nav className="px-2 py-4">
//         {navItems.map((item) => {
//           const isActive = location.pathname === item.href;
//           return (
//             <Link
//               key={item.name}
//               to={item.href}
//               className={cn(
//                 "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
//                 isActive
//                   ? "bg-primary text-primary-foreground"
//                   : "text-muted-foreground hover:bg-muted hover:text-foreground"
//               )}
//             >
//               <item.icon className="h-5 w-5" />
//               {!isCollapsed && item.name}
//             </Link>
//           );
//         })}
//       </nav>
//     </aside>
//   );
// }
