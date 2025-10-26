export function getGreeting(): string {
  const now = new Date();
  const hour = now.getHours();

  if (hour >= 5 && hour < 12) {
    return "Hi, Good Morning!";
  } else if (hour >= 12 && hour < 17) {
    return "Hi, Good Afternoon!";
  } else if (hour >= 17 && hour < 21) {
    return "Hi, Good Evening!";
  } else {
    return "Hi, Good Night!";
  }
}
