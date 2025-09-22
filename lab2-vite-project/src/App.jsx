import Profile from "./components/Profile";
import "./App.css";

export default function App() {
  const users = [
    {
      id: 1,
      name: "Leanne Graham",
      role: "Frontend Developer",
    },
    {
      id: 2,
      name: "Ervin Howell",
      role: "Backend Developer",
    },
    {
      id: 3,
      name: "Clementine Bauch",
      role: "UI/UX Designer",
    },
    {
      id: 4,
      name: "Patricia Lebsack",
      role: "QA Engineer",
    },
    {
      id: 5,
      name: "Chelsey Dietrich",
      role: "Project Manager",
    },
    {
      id: 6,
      name: "Mrs. Dennis Schulist",
      role: "DevOps Engineer",
    },
    {
      id: 7,
      name: "Kurtis Weissnat",
      role: "Mobile Developer",
    },
    {
      id: 8,
      name: "Nicholas Runolfsdottir",
      role: "Data Analyst"
    },
    {
      id: 9,
      name: "Glenna Reichert",
      role: "HR Manager"
    }
  ].map(user => ({
    ...user,
    avatarUrl: `https://cataas.com/cat?random=${Math.random()}`
  }));

  return (
    <div className="app">
      <h1>Cat Profiles</h1>
      <div className="profiles-grid">
        {users.map(user => (
          <Profile
            key={user.id}
            name={user.name}
            role={user.role}
            avatarUrl={user.avatarUrl}
          />
        ))}
      </div>
    </div>
  );
}
