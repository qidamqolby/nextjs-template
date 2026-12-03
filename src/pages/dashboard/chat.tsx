import { ChatDemo } from "@/components/dashboard/ChatDemo";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export default function ChatPage() {
  return (
    <DashboardLayout title="Live chat">
      <ChatDemo />
    </DashboardLayout>
  );
}
