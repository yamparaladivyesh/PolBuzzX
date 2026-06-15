import { useEffect, useState } from "react";

import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

import "./TrendAnalysis.css";

import {
  Search,
  Activity,
  Flame,
  MessagesSquare,
  Download
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip
} from "recharts";

import api from "../../api";

function TrendAnalysis() {

  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");

  const [values, setValues] = useState([]);

  const [selectedValue, setSelectedValue] = useState("");

  const [loading, setLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  const [data, setData] = useState(null);

  useEffect(() => {

    fetchCategories();

  }, []);

  const fetchCategories = async () => {

    try {

      const response = await api.get("/api/filter-categories");

      setCategories(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const fetchValues = async (category) => {

    try {

      const response = await api.get(`/api/filter-values/${category}`);

      setValues(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const analyzeTrend = async () => {

    if (!selectedCategory || !selectedValue) return;

    try {

      setLoading(true);

      const response = await api.post(
        "/api/trend-analysis",
        {
          category: selectedCategory,
          value: selectedValue
        }
      );

      setData(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  const downloadTrendReport = async () => {
    if (!data || pdfLoading) return;

    const element = document.querySelector(".trend-page");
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

      pdf.save(`${selectedValue || "trend"}_report.pdf`);
    } catch (error) {
      console.error(error);
    } finally {
      setPdfLoading(false);
    }
  };

  const pieData = [

    {
      name: "Positive",
      value: data?.sentiment?.positive || 0
    },

    {
      name: "Negative",
      value: data?.sentiment?.negative || 0
    },

    {
      name: "Neutral",
      value: data?.sentiment?.neutral || 0
    }

  ];

  const COLORS = [
    "#22C55E",
    "#EF4444",
    "#EAB308"
  ];

  const getPublicMood = () => {

    if (!data) return "";

    if (
      data.sentiment.positive >
      data.sentiment.negative
    ) {

      return "Mostly Positive";
    }

    if (
      data.sentiment.negative >
      data.sentiment.positive
    ) {

      return "Mostly Negative";
    }

    return "Balanced";
  };

  return (

    <div className="trend-page">

      <div className="trend-container">

        <div className="trend-header">

          <h1>
            Trend Analysis
          </h1>

          <p>
            Analyze election discussions,
            public sentiment, and trending
            political conversations from
            Twitter data.
          </p>

        </div>

        <div className="filters-box">

          <select
            value={selectedCategory}
            onChange={(e) => {

              setSelectedCategory(
                e.target.value
              );

              fetchValues(
                e.target.value
              );
            }}
          >

            <option value="">
              Select Category
            </option>

            {
              categories?.map((category, index) => (

                <option
                  key={index}
                  value={category}
                >

                  {category}

                </option>
              ))
            }

          </select>

          <select
            value={selectedValue}
            onChange={(e) =>
              setSelectedValue(
                e.target.value
              )
            }
          >

            <option value="">
              Select Value
            </option>

            {
              values?.map((value, index) => (

                <option
                  key={index}
                  value={value}
                >

                  {value}

                </option>
              ))
            }

          </select>

          <button onClick={analyzeTrend}>

            <Search size={18} />

            {
              loading
                ? "Analyzing..."
                : "Analyze"
            }

          </button>

        </div>

        {

          data && (

            <>

              <div className="analytics-card">

                <div className="sentiment-side">

                  <h2>
                    Sentiment Distribution
                  </h2>

                  <div className="ring-content">

                    <div className="ring-chart-wrapper">

                      <ResponsiveContainer
                        width="100%"
                        height={260}
                      >

                        <PieChart>

                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="46%"
                            innerRadius={72}
                            outerRadius={102}
                            dataKey="value"
                          >

                            {
                              pieData?.map(
                                (entry, index) => (

                                  <Cell
                                    key={index}
                                    fill={COLORS[index]}
                                  />
                                )
                              )
                            }

                          </Pie>

                        </PieChart>

                      </ResponsiveContainer>

                      <div className="chart-center">

                        <h3>
                          {data.total_tweets}
                        </h3>

                        <span>
                          Tweets
                        </span>

                      </div>

                    </div>

                    <div className="legend-box">

                      {
                        pieData?.map(
                          (item, index) => (

                            <div
                              className="legend-item"
                              key={index}
                            >

                              <div className="legend-left">

                                <div
                                  className="legend-color"
                                  style={{
                                    background:
                                      COLORS[index]
                                  }}
                                ></div>

                                <span>
                                  {item.name}
                                </span>

                              </div>

                              <strong>
                                {item.value}
                              </strong>

                            </div>
                          )
                        )
                      }

                    </div>

                  </div>

                </div>

                <div className="insights-side">

                  <h2>
                    Live Insights
                  </h2>

                  <div className="insight-row">

                    <div className="insight-left">

                      <div className="insight-icon">
                        <Activity size={20} />
                      </div>

                      <div>

                        <h4>
                          Public Mood
                        </h4>

                        <p>
                          {getPublicMood()}
                        </p>

                      </div>

                    </div>

                    <strong>
                      Active
                    </strong>

                  </div>

                  <div className="insight-row">

                    <div className="insight-left">

                      <div className="insight-icon">
                        <Flame size={20} />
                      </div>

                      <div>

                        <h4>
                          Engagement
                        </h4>

                        <p>
                          High Discussion
                        </p>

                      </div>

                    </div>

                    <strong>
                      High
                    </strong>

                  </div>

                  <div className="insight-row">

                    <div className="insight-left">

                      <div className="insight-icon">
                        <MessagesSquare size={20} />
                      </div>

                      <div>

                        <h4>
                          Trend Strength
                        </h4>

                        <p>
                          Political Conversations
                        </p>

                      </div>

                    </div>

                    <strong>
                      Strong
                    </strong>

                  </div>

                </div>

              </div>

              <div className="topics-section">

                <h2>
                  Trending Topics
                </h2>

                <div className="topics-grid">

                  {
                    data?.top_topics?.map(
                      (topic, index) => (

                        <div
                          className="topic-pill"
                          key={index}
                        >

                          #{topic.topic}

                          <span>
                            {topic.count}
                          </span>

                        </div>
                      )
                    )
                  }

                </div>

              </div>

              <div className="bottom-section">

                <div className="timeline-section">

                  <h2>
                    Timeline Activity
                  </h2>

                  <ResponsiveContainer
                    width="100%"
                    height={220}
                  >

                    <LineChart
                      data={data?.timeline_data}
                      margin={{
                        top: 10,
                        right: 10,
                        left: -20,
                        bottom: 0
                      }}
                    >

                      <defs>

                        <linearGradient
                          id="lineGlow"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >

                          <stop
                            offset="0%"
                            stopColor="#8B5CF6"
                            stopOpacity={1}
                          />

                          <stop
                            offset="100%"
                            stopColor="#6366F1"
                            stopOpacity={0.2}
                          />

                        </linearGradient>

                      </defs>

                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) =>
                          value.slice(5)
                        }
                        interval={2}
                        tick={{
                          fill: "#64748B",
                          fontSize: 10
                        }}
                        axisLine={false}
                        tickLine={false}
                      />

                      <Tooltip
                        contentStyle={{
                          background: "#020617",
                          border: "1px solid rgba(255,255,255,0.05)",
                          borderRadius: "12px",
                          color: "white"
                        }}
                      />

                      <Line
                        type="monotone"
                        dataKey="count"
                        stroke="url(#lineGlow)"
                        strokeWidth={3}
                        dot={false}
                        activeDot={{
                          r: 5,
                          fill: "#8B5CF6"
                        }}
                        strokeLinecap="round"
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </div>

                <div className="tweets-section">

                  <h2>
                    Recent Tweets
                  </h2>

                  <div className="tweets-feed">

                    {
                      data?.recent_tweets?.slice(0, 3).map(
                        (tweet, index) => (

                          <div
                            className="tweet-card"
                            key={index}
                          >

                            <p>
                              {tweet.tweet || (typeof tweet === 'string' ? tweet : JSON.stringify(tweet))}
                            </p>

                            <span className="tweet-time">

                              {
                                (tweet.timestamp || '').slice(0, 10)
                              }

                            </span>

                          </div>
                        )
                      )
                    }

                  </div>

                </div>

              </div>

              <div className="report-footer">
                <button
                  className="download-button"
                  onClick={downloadTrendReport}
                  disabled={pdfLoading}
                >
                  <Download size={18} />
                  {pdfLoading ? "Generating Report..." : "Download Report"}
                </button>
              </div>

            </>
          )
        }

      </div>

    </div>
  );
}

export default TrendAnalysis;