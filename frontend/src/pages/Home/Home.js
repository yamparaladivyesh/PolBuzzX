import "./Home.css";

import {
  TrendingUp,
  Users,
  MessageCircleMore,
  Download
} from "lucide-react";

function Home() {

  return (

    <div className="home">

      {/* HERO SECTION */}

      <section className="hero-section">

        {/* LEFT */}

        <div className="hero-left">

          <h1>

            <span className="small-white">
              Analyze
            </span>

            <span className="gradient-text">
              Election Sentiment
            </span>

            <span className="bottom-white">
              Through Twitter Data
            </span>

          </h1>

          <p>
            Track public opinion, political conversations,
            and election discussions by analyzing Twitter data.
            Understand how people react to political events,
            trending election topics, and candidate discussions
            through Twitter conversations and public sentiment.
          </p>

        </div>

        {/* RIGHT */}

        <div className="hero-right">

          <div className="network-visual">

            {/* CENTER NODE */}

            <div className="center-node">

              <div className="pulse-ring"></div>

              <div className="pulse-ring second"></div>

              <div className="main-node">

                <h2>
                  Election
                </h2>

                <span>
                  Sentiment
                </span>

              </div>

            </div>

            {/* FLOATING NODES */}

            <div className="floating-node node1">
              Tweets
            </div>

            <div className="floating-node node2">
              Public Opinion
            </div>

            <div className="floating-node node3">
              Discussions
            </div>

            <div className="floating-node node4">
              Candidates
            </div>

            <div className="floating-node node5">
              Trends
            </div>

            <div className="floating-node node6">
              Reactions
            </div>

            {/* CONNECTION LINES */}

            <div className="line line1"></div>
            <div className="line line2"></div>
            <div className="line line3"></div>
            <div className="line line4"></div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="features-section">

        <div className="feature-card">

          <div className="feature-icon">
            <TrendingUp size={30} />
          </div>

          <h3>
            Political Trend Analytics
          </h3>

          <p>
            Monitor how election discussions
            trend across Twitter conversations.
          </p>

        </div>

        <div className="feature-card">

          <div className="feature-icon">
            <Users size={30} />
          </div>

          <h3>
            Candidate Comparison
          </h3>

          <p>
            Compare public sentiment and
            engagement between candidates.
          </p>

        </div>

        <div className="feature-card">

          <div className="feature-icon">
            <MessageCircleMore size={30} />
          </div>

          <h3>
            Tweet Analysis
          </h3>

          <p>
            Identify positive, negative,
            and neutral tweet sentiment.
          </p>

        </div>

        <div className="feature-card">

          <div className="feature-icon">
            <Download size={30} />
          </div>

          <h3>
            Download Reports
          </h3>

          <p>
            Export election insights and
            analyzed sentiment reports.
          </p>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <h2>
          PolBuzzX
        </h2>

        <p>
          Twitter Election Sentiment Analysis Platform
        </p>

        <div className="footer-links">

          <span>Home</span>
          <span>Trend Analysis</span>
          <span>Candidate Comparison</span>
          <span>Tweet Analysis</span>

        </div>

        <small>
          © 2026 PolBuzzX. All rights reserved.
        </small>

      </footer>

    </div>
  );
}

export default Home;