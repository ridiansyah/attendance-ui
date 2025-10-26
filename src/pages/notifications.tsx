import HeaderNotification from "../components/header-notification";
import NotificationList from "../components/notification-list";

const NotificationsPage: React.FC<{
  onNavigate: (page: "home" | "notifications") => void;
}> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-white overflow-hidden relative h-screen">
      <HeaderNotification onNavigate={onNavigate} />
      <div className="h-full overflow-y-auto pt-14 flex flex-col">
        <NotificationList />
      </div>
    </div>
  );
};
export default NotificationsPage;
