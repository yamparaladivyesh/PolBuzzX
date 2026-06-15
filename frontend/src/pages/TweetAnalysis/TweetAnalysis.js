import { useState } from "react";
import api from "../../api";

import "./TweetAnalysis.css";

function TweetAnalysis() {

  const [tweet, setTweet] = useState("");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  const analyzeTweet = async () => {

    if (!tweet.trim()) return;

    try {

      setLoading(true);

      const response = await api.post(
        "/api/analyze",
        {
          tweet: tweet
        }
      );

      setResult(response.data);

    } catch (error) {

      console.log(error);

      alert("Failed to analyze tweet");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="tweet-analysis-page">

      <div className="tweet-analysis-container">

        {/* TITLE */}

        <h1>
          Tweet Analysis
        </h1>

        <p>
          Analyze political tweets and understand
          public sentiment from Twitter discussions.
        </p>

        {/* INPUT */}

        <div className="tweet-input-box">

          <textarea
            placeholder="Enter tweet text here..."
            value={tweet}
            onChange={(e) => setTweet(e.target.value)}
          />

          <button onClick={analyzeTweet}>

            {
              loading
              ? "Analyzing..."
              : "Analyze Tweet"
            }

          </button>

        </div>

        {/* RESULT */}

        {
          result && (

            <div className="result-card">

              <div className="sentiment-header">

                <h2>
                  Sentiment
                </h2>

                <span className={`badge ${result.sentiment.toLowerCase()}`}>

                  {result.sentiment}

                </span>

              </div>

              {/* CONFIDENCE */}

              <div className="confidence-section">

                <div className="confidence-top">

                  <span>
                    Confidence
                  </span>

                  <span>
                    {result.confidence.toFixed(2)}%
                  </span>

                </div>

                <div className="progress-bar">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${result.confidence}%`
                    }}
                  ></div>

                </div>

              </div>

            </div>
          )
        }

      </div>

    </div>
  );
}

export default TweetAnalysis;