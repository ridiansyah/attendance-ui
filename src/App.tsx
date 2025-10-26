import React, { useState } from "react";
import HomePage from "./pages/home";
import NotificationsPage from "./pages/notifications";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<"home" | "notifications">(
    "home"
  );

  return (
    <div className="min-h-screen max-w-md mx-auto border border-gray-200">
      {currentPage === "home" ? (
        <HomePage onNavigate={setCurrentPage} />
      ) : (
        <NotificationsPage onNavigate={setCurrentPage} />
      )}
    </div>
  );
};

export default App;
