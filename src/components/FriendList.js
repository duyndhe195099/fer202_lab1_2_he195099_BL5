import { useState } from "react";
import FriendItem from "./FriendItem";

const FriendList = ({ initialFriends }) => {
  
  const [friends, setFriends] = useState(initialFriends);

  
  const handleToggleFollow = (id) => {
    setFriends((prev) =>
      prev.map((friend) =>
        friend.id === id ? { ...friend, isFollowing: !friend.isFollowing } : friend
      )
    );
  };

  return (
    <section className="friends">
      <h2 className="friends-title">My Friends</h2>
      <p className="muted">Total Friends: {friends.length}</p>

    
      <ul className="friend-list">
        {friends.map((friend) => (
          <FriendItem key={friend.id} friend={friend} onToggleFollow={handleToggleFollow} />
        ))}
      </ul>
    </section>
  );
};

export default FriendList;
