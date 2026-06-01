import { useState } from "react";

type UserProfile = {
  username: string;
  age: string;
  interest: string;
};

type Creator = {
  id: number;
  name: string;
  handle: string;
  platform: string;
  bio: string;
  followers: string;
};

type VideoPost = {
  id: number;
  creator: string;
  caption: string;
  video: string;
  likes: number;
  comments: number;
  shares: number;
  category: string;
};

export default function App() {
  const [hasSetup, setHasSetup] = useState(false);
  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [interest, setInterest] = useState("");

  const [screen, setScreen] = useState("home");
  const [feedMode, setFeedMode] = useState("forYou");
  const [search, setSearch] = useState("");
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [followedCreators, setFollowedCreators] = useState<string[]>([]);
  const [likedVideos, setLikedVideos] = useState<number[]>([]);
  const [reportedVideos, setReportedVideos] = useState<number[]>([]);
  const [uploadedVideo, setUploadedVideo] = useState<string | null>(null);

  const userProfile: UserProfile = { username, age, interest };

  const creators: Creator[] = [
    {
      id: 1,
      name: "MrBeast",
      handle: "@MrBeast",
      platform: "YouTube",
      bio: "Big challenges and entertainment.",
      followers: "300M+",
    },
    {
      id: 2,
      name: "KSI",
      handle: "@KSI",
      platform: "YouTube",
      bio: "Music, boxing and entertainment.",
      followers: "40M+",
    },
    {
      id: 3,
      name: "Charli D'Amelio",
      handle: "@charlidamelio",
      platform: "TikTok",
      bio: "Dance and lifestyle videos.",
      followers: "150M+",
    },
    {
      id: 4,
      name: "Addison Rae",
      handle: "@addisonre",
      platform: "TikTok",
      bio: "Lifestyle and creator videos.",
      followers: "80M+",
    },
  ];

  const [videos, setVideos] = useState<VideoPost[]>([
    {
      id: 1,
      creator: "@MrBeast",
      caption: "Big challenge preview 🎥",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
      likes: 12400,
      comments: 340,
      shares: 89,
      category: "Comedy",
    },
    {
      id: 2,
      creator: "@KSI",
      caption: "Music moment ✨",
      video: "https://www.w3schools.com/html/movie.mp4",
      likes: 8100,
      comments: 120,
      shares: 45,
      category: "Music",
    },
    {
      id: 3,
      creator: "@MrBeast",
      caption: "Gaming challenge 🔥",
      video: "https://www.w3schools.com/html/movie.mp4",
      likes: 15500,
      comments: 500,
      shares: 100,
      category: "Gaming",
    },
    {
      id: 4,
      creator: "@charlidamelio",
      caption: "Dance clip 💃",
      video: "https://www.w3schools.com/html/mov_bbb.mp4",
      likes: 9900,
      comments: 210,
      shares: 78,
      category: "Lifestyle",
    },
  ]);

  const forYouVideos = [...videos].sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;

    if (a.category === userProfile.interest) scoreA += 50;
    if (b.category === userProfile.interest) scoreB += 50;

    if (followedCreators.includes(a.creator)) scoreA += 40;
    if (followedCreators.includes(b.creator)) scoreB += 40;

    if (likedVideos.includes(a.id)) scoreA -= 10;
    if (likedVideos.includes(b.id)) scoreB -= 10;

    scoreA += a.likes / 1000;
    scoreB += b.likes / 1000;

    return scoreB - scoreA;
  });

  const trendingVideos = [...videos].sort((a, b) => {
    const scoreA = a.likes + a.comments * 5 + a.shares * 10;
    const scoreB = b.likes + b.comments * 5 + b.shares * 10;
    return scoreB - scoreA;
  });

  const followingVideos = videos.filter((video) =>
    followedCreators.includes(video.creator)
  );

  let visibleVideos = forYouVideos;

  if (feedMode === "trending") visibleVideos = trendingVideos;
  if (feedMode === "following") visibleVideos = followingVideos;

  const filteredCreators = creators.filter(
    (creator) =>
      creator.name.toLowerCase().includes(search.toLowerCase()) ||
      creator.handle.toLowerCase().includes(search.toLowerCase()) ||
      creator.platform.toLowerCase().includes(search.toLowerCase())
  );

  const creatorVideos = selectedCreator
    ? videos.filter((video) => video.creator === selectedCreator.handle)
    : [];

  function startApp() {
    if (!username || !age || !interest) {
      alert("Please fill in username, age and interest.");
      return;
    }

    setHasSetup(true);
  }

  function openCreator(creator: Creator) {
    setSelectedCreator(creator);
    setScreen("creator");
  }

  function toggleFollow(handle: string) {
    followedCreators.includes(handle)
      ? setFollowedCreators(followedCreators.filter((item) => item !== handle))
      : setFollowedCreators([...followedCreators, handle]);
  }

  function toggleLike(videoId: number) {
    if (likedVideos.includes(videoId)) {
      setLikedVideos(likedVideos.filter((id) => id !== videoId));
      setVideos(
        videos.map((video) =>
          video.id === videoId
            ? { ...video, likes: video.likes - 1 }
            : video
        )
      );
    } else {
      setLikedVideos([...likedVideos, videoId]);
      setVideos(
        videos.map((video) =>
          video.id === videoId
            ? { ...video, likes: video.likes + 1 }
            : video
        )
      );
    }
  }

  function reportVideo(videoId: number) {
    if (!reportedVideos.includes(videoId)) {
      setReportedVideos([...reportedVideos, videoId]);
    }

    alert("Thanks for reporting. Our safety team would review this content.");
  }

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const videoUrl = URL.createObjectURL(file);
    setUploadedVideo(videoUrl);

    const newVideo: VideoPost = {
      id: Date.now(),
      creator: "@" + userProfile.username,
      caption: "My new NextGen upload 🚀",
      video: videoUrl,
      likes: 0,
      comments: 0,
      shares: 0,
      category: userProfile.interest,
    };

    setVideos([newVideo, ...videos]);
  }

  function formatNumber(num: number) {
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  }

  const pageStyle = {
    padding: "20px",
    paddingBottom: "100px",
  };

  const buttonStyle = {
    border: "none",
    borderRadius: "20px",
    padding: "10px 16px",
    background: "linear-gradient(90deg, #00f0ff, #ff00c8)",
    color: "black",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const smallTabStyle = {
    border: "none",
    borderRadius: "20px",
    padding: "8px 12px",
    color: "white",
    cursor: "pointer",
  };

  if (!hasSetup) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "black",
          color: "white",
          fontFamily: "Arial",
          padding: "30px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 420,
            background: "#111",
            padding: 25,
            borderRadius: 25,
            boxShadow:
              "0 0 25px rgba(0,240,255,0.25), 0 0 40px rgba(255,0,200,0.15)",
          }}
        >
          <h1>NextGen</h1>
          <p style={{ color: "#aaa" }}>
            Set up your profile. Recommended age: 11+
          </p>

          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            style={{
              width: "100%",
              padding: 13,
              borderRadius: 14,
              border: "none",
              marginBottom: 12,
            }}
          />

          <input
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age"
            type="number"
            style={{
              width: "100%",
              padding: 13,
              borderRadius: 14,
              border: "none",
              marginBottom: 12,
            }}
          />

          <select
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            style={{
              width: "100%",
              padding: 13,
              borderRadius: 14,
              border: "none",
              marginBottom: 18,
            }}
          >
            <option value="">Pick main interest</option>
            <option value="Gaming">Gaming</option>
            <option value="Music">Music</option>
            <option value="Fashion">Fashion</option>
            <option value="Comedy">Comedy</option>
            <option value="Sports">Sports</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Trending">Trending</option>
          </select>

          <button onClick={startApp} style={{ ...buttonStyle, width: "100%" }}>
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100vh",
        overflowY: screen === "home" ? "scroll" : "hidden",
        scrollSnapType: screen === "home" ? "y mandatory" : "none",
        background: "black",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 20,
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h2 style={{ margin: 0 }}>NG NextGen</h2>
        <button onClick={() => setScreen("profile")} style={buttonStyle}>
          @{userProfile.username}
        </button>
      </div>

      {screen === "home" && (
        <>
          <div
            style={{
              position: "fixed",
              top: 65,
              left: 0,
              right: 0,
              zIndex: 25,
              display: "flex",
              justifyContent: "center",
              gap: 8,
              padding: "8px",
            }}
          >
            <button
              onClick={() => setFeedMode("forYou")}
              style={{
                ...smallTabStyle,
                background:
                  feedMode === "forYou"
                    ? "linear-gradient(90deg, #00f0ff, #ff00c8)"
                    : "rgba(20,20,20,0.8)",
              }}
            >
              For You
            </button>

            <button
              onClick={() => setFeedMode("trending")}
              style={{
                ...smallTabStyle,
                background:
                  feedMode === "trending"
                    ? "linear-gradient(90deg, #00f0ff, #ff00c8)"
                    : "rgba(20,20,20,0.8)",
              }}
            >
              🔥 Trending
            </button>

            <button
              onClick={() => setFeedMode("following")}
              style={{
                ...smallTabStyle,
                background:
                  feedMode === "following"
                    ? "linear-gradient(90deg, #00f0ff, #ff00c8)"
                    : "rgba(20,20,20,0.8)",
              }}
            >
              Following
            </button>
          </div>

          {visibleVideos.length === 0 && (
            <div style={{ padding: "140px 20px" }}>
              <h2>No videos yet</h2>
              <p>Follow creators to see videos here.</p>
            </div>
          )}

          {visibleVideos.map((post) => (
            <section
              key={post.id}
              style={{
                height: "100vh",
                scrollSnapAlign: "start",
                position: "relative",
                background: "black",
              }}
            >
              <video
                src={post.video}
                controls
                loop
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.25), rgba(0,0,0,0))",
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  right: 18,
                  bottom: 120,
                  textAlign: "center",
                  fontSize: 22,
                }}
              >
                <div
                  onClick={() => toggleLike(post.id)}
                  style={{
                    cursor: "pointer",
                    color: likedVideos.includes(post.id)
                      ? "#ff4fd8"
                      : "white",
                    textShadow: likedVideos.includes(post.id)
                      ? "0 0 20px #ff00c8"
                      : "none",
                  }}
                >
                  ❤️
                  <br />
                  <span style={{ fontSize: 13 }}>
                    {formatNumber(post.likes)}
                  </span>
                </div>

                <br />

                <div>
                  💬
                  <br />
                  <span style={{ fontSize: 13 }}>{post.comments}</span>
                </div>

                <br />

                <div>
                  ↗️
                  <br />
                  <span style={{ fontSize: 13 }}>{post.shares}</span>
                </div>

                <br />

                <button
                  onClick={() => reportVideo(post.id)}
                  style={{
                    border: "none",
                    borderRadius: 15,
                    padding: "6px 8px",
                    background: reportedVideos.includes(post.id)
                      ? "#444"
                      : "rgba(255,255,255,0.2)",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  🚩
                </button>
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: 95,
                  left: 20,
                  right: 90,
                }}
              >
                <h2>{post.creator}</h2>
                <p>{post.caption}</p>
                <p style={{ color: "#00f0ff" }}>{post.category}</p>
              </div>
            </section>
          ))}
        </>
      )}

      {screen === "discover" && (
        <div style={pageStyle}>
          <h1 style={{ marginTop: 70 }}>Discover 🔍</h1>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search creators..."
            style={{
              width: "100%",
              padding: 14,
              borderRadius: 16,
              border: "none",
              marginBottom: 20,
            }}
          />

          {filteredCreators.map((creator) => (
            <div
              key={creator.id}
              onClick={() => openCreator(creator)}
              style={{
                background: "#111",
                padding: 18,
                borderRadius: 20,
                marginBottom: 14,
                cursor: "pointer",
              }}
            >
              <h3>{creator.name}</h3>
              <p>
                {creator.platform} • {creator.handle}
              </p>
              <p style={{ color: "#aaa" }}>{creator.followers} followers</p>
            </div>
          ))}
        </div>
      )}

      {screen === "creator" && selectedCreator && (
        <div style={pageStyle}>
          <button onClick={() => setScreen("discover")} style={buttonStyle}>
            ← Back
          </button>

          <div
            style={{
              marginTop: 30,
              padding: 25,
              borderRadius: 25,
              background: "#111",
            }}
          >
            <h1>{selectedCreator.name}</h1>
            <h3>{selectedCreator.handle}</h3>
            <p>{selectedCreator.bio}</p>

            <button
              onClick={() => toggleFollow(selectedCreator.handle)}
              style={buttonStyle}
            >
              {followedCreators.includes(selectedCreator.handle)
                ? "Following"
                : "Follow"}
            </button>
          </div>

          <h2>Videos</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
            }}
          >
            {creatorVideos.map((video) => (
              <div
                key={video.id}
                style={{
                  height: 160,
                  borderRadius: 12,
                  overflow: "hidden",
                  background: "#111",
                }}
              >
                <video
                  src={video.video}
                  muted
                  loop
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {screen === "upload" && (
        <div style={pageStyle}>
          <h1 style={{ marginTop: 70 }}>Upload ➕</h1>

          <input
            type="file"
            accept="video/*"
            onChange={handleUpload}
            style={{
              background: "#111",
              padding: 20,
              borderRadius: 20,
              width: "100%",
            }}
          />

          {uploadedVideo && (
            <div style={{ marginTop: 25 }}>
              <h2>Preview</h2>
              <video
                src={uploadedVideo}
                controls
                style={{
                  width: "100%",
                  borderRadius: 20,
                }}
              />
            </div>
          )}
        </div>
      )}

      {screen === "profile" && (
        <div style={pageStyle}>
          <h1 style={{ marginTop: 70 }}>Your Profile 👤</h1>

          <div
            style={{
              background: "#111",
              padding: 25,
              borderRadius: 25,
            }}
          >
            <h2>@{userProfile.username}</h2>
            <p>Interest: {userProfile.interest}</p>
            <p>Age: {userProfile.age}</p>
            <p>Following: {followedCreators.length}</p>
            <p>Liked videos: {likedVideos.length}</p>
            <p>Reports made: {reportedVideos.length}</p>
          </div>
        </div>
      )}

      {screen === "safety" && (
        <div style={pageStyle}>
          <h1 style={{ marginTop: 70 }}>Safety Center 🛡️</h1>

          <div
            style={{
              background: "#111",
              padding: 20,
              borderRadius: 20,
              marginBottom: 15,
            }}
          >
            <h2>Community Guidelines</h2>
            <p>NextGen is designed for safe creator discovery.</p>
            <p>✅ Be respectful</p>
            <p>✅ Support creators positively</p>
            <p>✅ Report unsafe or inappropriate content</p>
            <p>❌ No bullying</p>
            <p>❌ No harassment</p>
            <p>❌ No harmful content</p>
          </div>

          <div
            style={{
              background: "#111",
              padding: 20,
              borderRadius: 20,
            }}
          >
            <h2>Reports</h2>
            <p>You have reported {reportedVideos.length} video(s).</p>
            <p>In the full version, reports would be reviewed by moderators.</p>
          </div>
        </div>
      )}

      <div
        style={{
          position: "fixed",
          bottom: 15,
          left: 15,
          right: 15,
          zIndex: 30,
          padding: 14,
          display: "flex",
          justifyContent: "space-around",
          background: "rgba(20,20,20,0.9)",
          borderRadius: 30,
        }}
      >
        <button onClick={() => setScreen("home")}>🏠</button>
        <button onClick={() => setScreen("discover")}>🔍</button>
        <button onClick={() => setScreen("upload")}>➕</button>
        <button onClick={() => setScreen("safety")}>🛡️</button>
        <button onClick={() => setScreen("profile")}>👤</button>
      </div>
    </div>
  );
}