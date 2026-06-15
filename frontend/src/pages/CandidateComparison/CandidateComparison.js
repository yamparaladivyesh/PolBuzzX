import { useEffect, useState } from "react";

import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

import { Users, Zap, Download } from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
  CartesianGrid
} from "recharts";

import api from "../../api";
import "./CandidateComparison.css";

function CandidateComparison() {
  const [leaders1, setLeaders1] = useState([]);
  const [leaders2, setLeaders2] = useState([]);
  const [candidate1, setCandidate1] = useState("");
  const [candidate2, setCandidate2] = useState("");
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => {
    fetchLeaders();
  }, []);

  const fetchLeaders = async () => {
    try {
      const response = await api.get("/api/filter-values/leader");
      setLeaders1(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchRelatedLeaders = async (leader) => {
    try {
      const response = await api.get(`/api/related-leaders/${leader}`);
      setLeaders2(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleCompare = async () => {
    if (!candidate1 || !candidate2) return;

    try {
      setLoading(true);
      const response = await api.post("/api/candidate-comparison", {
        candidate1,
        candidate2
      });
      setComparison(response.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const getPositivePercent = (candidate) => {
    const total =
      candidate.sentiment.positive +
      candidate.sentiment.negative +
      candidate.sentiment.neutral;

    return ((candidate.sentiment.positive / total) * 100).toFixed(0);
  };

  const getTweetCount = (candidate) => {
    if (!candidate) return 0;

    const explicitCount =
      candidate.tweet_count ??
      candidate.total_tweets ??
      candidate.totalTweets;

    if (typeof explicitCount === "number") {
      return explicitCount;
    }

    if (Array.isArray(candidate.recent_tweets)) {
      return candidate.recent_tweets.length;
    }

    if (Array.isArray(candidate.tweets)) {
      return candidate.tweets.length;
    }

    return 0;
  };

  const getChartData = () => {
    if (!comparison) return [];

    return [
      {
        name: "Positive",
        candidate1: comparison.candidate1.sentiment.positive,
        candidate2: comparison.candidate2.sentiment.positive
      },
      {
        name: "Negative",
        candidate1: comparison.candidate1.sentiment.negative,
        candidate2: comparison.candidate2.sentiment.negative
      },
      {
        name: "Neutral",
        candidate1: comparison.candidate1.sentiment.neutral,
        candidate2: comparison.candidate2.sentiment.neutral
      }
    ];
  };

  const parseTimelineData = (timelineData) => {
    if (!timelineData || typeof timelineData !== "object") return [];

    return Object.entries(timelineData)
      .map(([timestamp, value]) => {
        const [datePart, timePart = "00:00"] = timestamp.split(" ");
        const [day, month, year] = datePart.split("-").map(Number);
        const [hour, minute] = timePart.split(":").map(Number);
        const date = new Date(year, month - 1, day, hour, minute);

        const label = `${String(day).padStart(2, "0")}-${String(month).padStart(2, "0")}`;

        return {
          date,
          label,
          value: Number(value) || 0
        };
      })
      .filter((point) => point.date instanceof Date && !Number.isNaN(point.date.getTime()))
      .sort((a, b) => a.date - b.date);
  };

  const getMomentumData = () => {
    if (!comparison) return [];

    const series1 = parseTimelineData(comparison.candidate1.timeline_data);
    const series2 = parseTimelineData(comparison.candidate2.timeline_data);

    const allLabels = Array.from(
      new Set([...series1.map((point) => point.label), ...series2.map((point) => point.label)])
    );

    const sortedLabels = allLabels.sort((a, b) => {
      const [ad, am] = a.split("-").map(Number);
      const [bd, bm] = b.split("-").map(Number);
      return am !== bm ? am - bm : ad - bd;
    });

    const map1 = Object.fromEntries(series1.map((point) => [point.label, point.value]));
    const map2 = Object.fromEntries(series2.map((point) => [point.label, point.value]));

    return sortedLabels.map((label) => ({
      day: label,
      c1: map1[label] ?? 0,
      c2: map2[label] ?? 0
    }));
  };

  const downloadComparisonReport = async () => {
    if (!comparison || pdfLoading) return;

    const element = document.querySelector(".comparison-page");
    if (!element) return;

    setPdfLoading(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: "#020617",
        useCORS: true,
        logging: false
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ unit: "px", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * pageWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${comparison.candidate1.candidate}_vs_${comparison.candidate2.candidate}_report.pdf`);
    } catch (error) {
      console.error(error);
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <div className="comparison-page">
      <div className="comparison-container">
        <div className="comparison-header">
          <h1>Candidate Comparison</h1>
          <p>
            Compare political leaders, public engagement, sentiment trends and live Twitter discussions.
          </p>
        </div>

        <div className="comparison-filters">
          <select
            value={candidate1}
            onChange={(e) => {
              setCandidate1(e.target.value);
              fetchRelatedLeaders(e.target.value);
            }}
          >
            <option value="">Select Candidate 1</option>
            {leaders1?.map((leader, index) => (
              <option key={index} value={leader}>
                {leader}
              </option>
            ))}
          </select>

          <select
            value={candidate2}
            onChange={(e) => setCandidate2(e.target.value)}
          >
            <option value="">Select Candidate 2</option>
            {leaders2?.map((leader, index) => (
              <option key={index} value={leader}>
                {leader}
              </option>
            ))}
          </select>

          <button onClick={handleCompare}>
            <Zap size={18} />
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {comparison && (
          <>
            <div className="overview-grid">
              <div className="candidate-card">
                <div className="candidate-card-inner">
                  <div className="candidate-card-left">
                    <span className="candidate-card-label">Candidate</span>
                    <h2>{comparison.candidate1.candidate}</h2>
                    <div className="tweet-summary">
                      <div className="tweet-box">
                        <span className="tweet-value">
                          {getTweetCount(comparison.candidate1)}
                        </span>
                        <span className="tweet-label">Total Tweets</span>
                      </div>
                    </div>
                  </div>
                  <div className="support-panel">
                    <div className="support-ring">
                      <div className="support-ring-content">
                        <h1>{getPositivePercent(comparison.candidate1)}%</h1>
                        <span>Support</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="candidate-card">
                <div className="candidate-card-inner">
                  <div className="candidate-card-left">
                    <span className="candidate-card-label">Candidate</span>
                    <h2>{comparison.candidate2.candidate}</h2>
                    <div className="tweet-summary">
                      <div className="tweet-box">
                        <span className="tweet-value">
                          {getTweetCount(comparison.candidate2)}
                        </span>
                        <span className="tweet-label">Total Tweets</span>
                      </div>
                    </div>
                  </div>
                  <div className="support-panel">
                    <div className="support-ring">
                      <div className="support-ring-content">
                        <h1>{getPositivePercent(comparison.candidate2)}%</h1>
                        <span>Support</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="winner-card">
              <h2>Public Preference Leader</h2>
              <h1>
                {getPositivePercent(comparison.candidate1) > getPositivePercent(comparison.candidate2)
                  ? comparison.candidate1.candidate
                  : comparison.candidate2.candidate}
              </h1>
              <p>Leading in positive public sentiment</p>
            </div>

            <div className="chart-card">
              <div className="section-title">Sentiment Comparison</div>
              <ResponsiveContainer width="100%" height={420}>
                <BarChart data={getChartData()}>
                  <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" />
                  <XAxis dataKey="name" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip
                    contentStyle={{
                      background: "#0F172A",
                      border: "1px solid #312E81",
                      borderRadius: "16px",
                      color: "white",
                      boxShadow: "0 15px 40px rgba(0,0,0,.28)"
                    }}
                    formatter={(value, name) => [
                      value,
                      name === "candidate1"
                        ? comparison.candidate1.candidate
                        : comparison.candidate2.candidate
                    ]}
                  />
                  <Bar dataKey="candidate1" fill="#8B5CF6" radius={[12, 12, 0, 0]} />
                  <Bar dataKey="candidate2" fill="#22D3EE" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="topics-grid">
              <div className="topics-card">
                <h2>{comparison.candidate1.candidate}</h2>
                <div className="topics-list">
                  {comparison.candidate1.top_topics?.map((item, index) => (
                    <div className="topic-pill" key={index}>
                      {item.topic?.startsWith("#") ? item.topic : `#${item.topic}`}
                    </div>
                  ))}
                </div>
              </div>

              <div className="topics-card">
                <h2>{comparison.candidate2.candidate}</h2>
                <div className="topics-list">
                  {comparison.candidate2.top_topics?.map((item, index) => (
                    <div className="topic-pill" key={index}>
                      {item.topic?.startsWith("#") ? item.topic : `#${item.topic}`}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="momentum-card">
              <div className="section-title">Public Momentum</div>
              <ResponsiveContainer width="100%" height={380}>
                <LineChart data={getMomentumData()} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#1E293B" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" stroke="#94A3B8" tickLine={false} axisLine={false} minTickGap={10} />
                  <YAxis stroke="#94A3B8" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "#0F172A",
                      border: "1px solid #312E81",
                      borderRadius: "16px",
                      color: "white",
                      boxShadow: "0 15px 40px rgba(0,0,0,.28)",
                      padding: "12px 16px"
                    }}
                    formatter={(value, name) => [
                      value,
                      name === "c1"
                        ? comparison.candidate1.candidate
                        : comparison.candidate2.candidate
                    ]}
                    labelFormatter={(label) => `Date: ${label}`}
                  />
                  <Legend verticalAlign="top" align="right" iconType="circle" />
                  <Line
                    type="monotone"
                    dataKey="c1"
                    name={comparison.candidate1.candidate}
                    stroke="#8B5CF6"
                    strokeWidth={4}
                    dot={{ r: 6, stroke: "#fff", strokeWidth: 2, fill: "#8B5CF6" }}
                    activeDot={{ r: 8 }}
                    connectNulls
                  />
                  <Line
                    type="monotone"
                    dataKey="c2"
                    name={comparison.candidate2.candidate}
                    stroke="#22D3EE"
                    strokeWidth={4}
                    dot={{ r: 6, stroke: "#fff", strokeWidth: 2, fill: "#22D3EE" }}
                    activeDot={{ r: 8 }}
                    connectNulls
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="tweets-grid">
              <div className="tweets-card">
                <div className="tweets-header">
                  <h2>{comparison.candidate1.candidate}</h2>
                  <span className="tweet-count">{getTweetCount(comparison.candidate1)}</span>
                </div>
                {comparison.candidate1.recent_tweets?.slice(0, 3).map((tweet, index) => (
                  <div className="tweet-item" key={index}>
                    {typeof tweet === "string" ? tweet : tweet.tweet || JSON.stringify(tweet)}
                  </div>
                ))}
              </div>

              <div className="tweets-card">
                <div className="tweets-header">
                  <h2>{comparison.candidate2.candidate}</h2>
                  <span className="tweet-count">{getTweetCount(comparison.candidate2)}</span>
                </div>
                {comparison.candidate2.recent_tweets?.slice(0, 3).map((tweet, index) => (
                  <div className="tweet-item" key={index}>
                    {typeof tweet === "string" ? tweet : tweet.tweet || JSON.stringify(tweet)}
                  </div>
                ))}
              </div>
            </div>

            <div className="report-footer">
              <button
                className="download-button"
                onClick={downloadComparisonReport}
                disabled={pdfLoading}
              >
                <Download size={18} />
                {pdfLoading ? "Generating Report..." : "Download Report"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CandidateComparison;
