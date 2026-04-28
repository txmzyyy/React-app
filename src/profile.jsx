import { useState } from "react";

function Profile({ name, role }) {
  const [isFollowing, setIsFollowing] = useState(false);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="card">
      <div className="name">{name}</div>
      <div className="role">{role}</div>

      <button
        className={isFollowing ? "following" : ""}
        onClick={() => setIsFollowing(!isFollowing)}
      >
        {isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
}

export default Profile;