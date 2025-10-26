import Header from "../components/header";
import UserCard from "../components/user-card";
import TodayActivity from "../components/today-activity";
import NewsCard from "../components/news-card";
import BottomNavigation from "../components/bottom-navigation";
import UserOnline from "../components/user-online";

const HomePage: React.FC<{
  onNavigate: (page: "home" | "notifications") => void;
}> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-white overflow-hidden relative h-screen">
      <div className="h-full overflow-y-auto px-6 pt-6 pb-24 gap-6 flex flex-col">
        <Header onNavigate={onNavigate} />
        <UserCard />
        <TodayActivity />
        <NewsCard />
        <UserOnline />
      </div>
      <BottomNavigation />
    </div>
  );
};

export default HomePage;
