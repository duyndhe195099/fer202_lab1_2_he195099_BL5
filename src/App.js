import "./App.css";
import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";
import studentProfile from "./data/student";
import friends from "./data/friends";

function App() {
  return (
    <div className="app">
      <div className="card">
        {/* 1-4. Student Profile Card */}
        <StudentProfile student={studentProfile} />

        {/* 5. Friends List (below the profile card) */}
        <FriendList initialFriends={friends} />
      </div>
    </div>
  );
}

export default App;
