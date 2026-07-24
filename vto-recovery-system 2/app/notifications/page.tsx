import PageHeader from "@/components/layout/PageHeader";

import NotificationStats from "@/components/notifications/NotificationStats";
import NotificationFilters from "@/components/notifications/NotificationFilters";
import NotificationTable from "@/components/notifications/NotificationTable";
import SendNotificationButton from "@/components/notifications/SendNotificationButton";

export default function NotificationsPage() {
  return (
    <div className="space-y-6">

      <PageHeader
        title="Notifications"
        description="Manage reminders, alerts and system notifications."
      />

      <NotificationStats />

      <NotificationFilters />

      <SendNotificationButton />

      <NotificationTable />

    </div>
  );
}