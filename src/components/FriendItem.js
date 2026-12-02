const FriendItem = ({ friend, onToggleFollow }) => {
  const { id, name, age, address, isFollowing } = friend;

  return (
    <li className="friend-item">
      <span className="friend-info">{`${name} - ${age} - ${address}`}</span>

      <button
        className={`btn-follow ${isFollowing ? "following" : ""}`}
        onClick={() => onToggleFollow(id)}
      >
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </li>
  );
};

export default FriendItem;
