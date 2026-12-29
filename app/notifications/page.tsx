import { NotificationBell } from "@/components/notification-bell";
import { NotificationItem } from "@/components/notification-item";
import { MobileNavbar } from "@/components/mobile-navbar";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { demoNotifications } from "@/lib/demo-data";

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-[#070b17] text-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-violet-200">Inbox</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Notifications</h1>
          </div>
          <div className="flex items-center gap-2">
            <NotificationBell count={2} />
            <Button variant="secondary">Mark all as read</Button>
          </div>
        </div>

        <div className="space-y-4">
          {demoNotifications.map((item) => (
            <NotificationItem key={item.id} item={item} />
          ))}
        </div>
      </main>
      <MobileNavbar />
    </div>
  );
}
