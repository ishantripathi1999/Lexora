"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/authClient";
import { useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Home,
  Leaf,
  Plus,
  FileText,
  History,
  Settings,
  LogOut,
} from "lucide-react";

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending, refetch } = authClient.useSession();

  async function handleLogout() {
    await authClient.signOut();
    router.push("/signin");
    router.refresh();
  }

  return (
    <Sidebar className="border-sidebar-border bg-sidebar px-3 py-4">
      <SidebarHeader className="gap-0 border-0 p-0">
        <div className="flex items-center gap-2.5 px-[9px] pb-[21px] pt-1">
          <span className="grid size-[25px] place-items-center rounded-[7px] bg-primary text-[17px] font-extrabold text-primary-foreground">
            <Leaf size={14} strokeWidth={2.5} />
          </span>
          <p className="font-heading text-lg font-bold tracking-[-0.4px] text-sidebar-foreground">
            Lexora
          </p>
        </div>
        {/* <button className="mx-[5px] mb-5 flex items-center gap-2 rounded-[7px] border border-sidebar-border px-[10px] py-[9px] text-sm text-foreground transition-colors hover:bg-card">
          <span className="grid size-[23px] place-items-center rounded-md bg-[#626a43] text-[12px] font-bold text-primary-foreground">
            L
          </span>
          <span className="min-w-0 flex-1 truncate text-left">Personal workspace</span>
          <Plus size={13} className="text-muted-foreground" />
        </button> */}
      </SidebarHeader>
      <SidebarContent className="mt-5 gap-0">
        <SidebarGroup className="m-0 gap-0 p-0">
          <SidebarGroupLabel className="mb-[7px] h-auto px-[10px] py-0 text-[12px] font-medium uppercase tracking-[1px] text-muted-foreground hover:bg-transparent">
            Workspace
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <Link href="/app">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/app"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-sidebar-foreground data-active:bg-accent data-active:text-sidebar-foreground"
                  >
                    <Home className="size-4 text-primary" />
                    <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
            <Link href="/write">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/write"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-sidebar-foreground data-active:bg-accent data-active:text-sidebar-foreground"
                  >
                    <Plus className="size-4 text-primary" />
                    <span>New writing</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
            <Link href="/documents">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/documents"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-sidebar-foreground data-active:bg-accent data-active:text-sidebar-foreground"
                  >
                    <FileText className="size-4 text-primary" />
                    <span>My documents</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
            <Link href="/history">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/history"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-sidebar-foreground data-active:bg-accent data-active:text-sidebar-foreground"
                  >
                    <History className="size-4 text-primary" />
                    <span>History</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
            <Link href="/assistant">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/assistant"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-sidebar-foreground data-active:bg-accent data-active:text-sidebar-foreground"
                  >
                    <span className="grid size-4 place-items-center text-[17px] leading-none text-primary">
                      ✦
                    </span>
                    <span>AI Assistant</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="m-0 gap-0 p-0 mt-5">
          <SidebarGroupLabel className="mb-[7px] h-auto px-[10px] py-0 text-[12px] font-medium uppercase tracking-[1px] text-muted-foreground hover:bg-transparent">
            Preferences
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <Link href="/settings">
              <SidebarMenu className="gap-0">
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={pathname === "/settings"}
                    className="my-0.5 h-[34px] rounded-md px-[10px] text-[15px] text-sidebar-foreground data-active:bg-accent data-active:text-sidebar-foreground"
                  >
                    <Settings className="size-4 text-primary" />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </Link>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="mt-auto border-t border-border px-0 pb-0 pt-[13px]">
        <div className="group/account relative">
          <button
            type="button"
            aria-label="Open account menu"
            className="flex w-full items-center gap-[9px] rounded-md px-[9px] py-[7px] text-left transition-colors hover:bg-secondary"
          >
            <span className="grid size-[28px] place-items-center overflow-hidden rounded-md bg-accent text-[12px] font-semibold text-sidebar-foreground">
              {session?.user.name?.trim().charAt(0).toUpperCase() || "?"}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-foreground">
                {isPending ? "Loading..." : session?.user.name || "User"}
              </span>

              <span className="block truncate text-[12px] text-muted-foreground">
                {isPending ? "" : session?.user.email || ""}
              </span>
            </span>
          </button>

          <div className="invisible absolute bottom-full left-0 z-20 mb-2 w-full translate-y-1 rounded-lg border border-border bg-card p-1 opacity-0 shadow-[0_12px_32px_#0008] transition-all group-focus-within/account:visible group-focus-within/account:translate-y-0 group-focus-within/account:opacity-100 group-hover/account:visible group-hover/account:translate-y-0 group-hover/account:opacity-100">
            <button
              type="button"
              className="flex h-9 w-full items-center gap-2 rounded-md px-2.5 text-[15px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={handleLogout}
            >
              <LogOut size={15} />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
