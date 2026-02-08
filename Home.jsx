import { useState } from "react";
import "./Home.css";
import Work from "./Work";

function Home() {
  const [showWork, setShowWork] = useState(false);

  const handleViewWork = () => {
    setShowWork(true);

    setTimeout(() => {
      const section = document.getElementById("work");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <>
      <section className="hero">
        <h1>Hi, I'm Pranav</h1>
        <p>Frontend Developer | React Enthusiast</p>

        <button onClick={handleViewWork}>
          View My Work
        </button>
      </section>

      {/* Show only after button click */}
      {showWork && <Work />}
    </>
  );
}

export default Home;
