from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import getSampleStyleSheet

from app.services.trend_service import analyze_trend

from app.services.comparison_service import compare_candidates


# =====================================
# GENERATE TREND REPORT
# =====================================

def generate_trend_report(
    filter_type,
    value
):

    file_path = "trend_report.pdf"

    doc = SimpleDocTemplate(
        file_path
    )

    styles = getSampleStyleSheet()

    elements = []


    # ---------------------------------
    # GET DATA
    # ---------------------------------

    data = analyze_trend(
        filter_type,
        value
    )


    # ---------------------------------
    # TITLE
    # ---------------------------------

    elements.append(
        Paragraph(
            "Political Trend Analysis Report",
            styles["Title"]
        )
    )

    elements.append(
        Spacer(1, 20)
    )


    # ---------------------------------
    # FILTER INFO
    # ---------------------------------

    elements.append(
        Paragraph(
            f"<b>Filter Type:</b> {filter_type}",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Selected Value:</b> {value}",
            styles["BodyText"]
        )
    )


    # ---------------------------------
    # SENTIMENT
    # ---------------------------------

    sentiment = data["sentiment"]

    elements.append(
        Spacer(1, 20)
    )

    elements.append(
        Paragraph(
            f"<b>Positive:</b> {sentiment['positive']}",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Negative:</b> {sentiment['negative']}",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Neutral:</b> {sentiment['neutral']}",
            styles["BodyText"]
        )
    )


    # ---------------------------------
    # TOP TOPICS
    # ---------------------------------

    elements.append(
        Spacer(1, 20)
    )

    elements.append(
        Paragraph(
            "<b>Top Topics</b>",
            styles["Heading2"]
        )
    )

    for topic in data["top_topics"]:

        elements.append(
            Paragraph(
                f"{topic['topic']} - {topic['count']}",
                styles["BodyText"]
            )
        )


    # ---------------------------------
    # RECENT TWEETS
    # ---------------------------------

    elements.append(
        Spacer(1, 20)
    )

    elements.append(
        Paragraph(
            "<b>Recent Tweets</b>",
            styles["Heading2"]
        )
    )

    for tweet in data["recent_tweets"]:

        elements.append(
            Paragraph(
                tweet,
                styles["BodyText"]
            )
        )


    # ---------------------------------
    # BUILD PDF
    # ---------------------------------

    doc.build(elements)

    return file_path


# =====================================
# GENERATE COMPARISON REPORT
# =====================================

def generate_comparison_report(
    candidate1,
    candidate2
):

    file_path = "comparison_report.pdf"

    doc = SimpleDocTemplate(
        file_path
    )

    styles = getSampleStyleSheet()

    elements = []


    # ---------------------------------
    # GET DATA
    # ---------------------------------

    data = compare_candidates(
        candidate1,
        candidate2
    )


    # ---------------------------------
    # TITLE
    # ---------------------------------

    elements.append(
        Paragraph(
            "Candidate Comparison Report",
            styles["Title"]
        )
    )

    elements.append(
        Spacer(1, 20)
    )


    # ---------------------------------
    # CANDIDATE 1
    # ---------------------------------

    c1 = data["candidate1"]

    elements.append(
        Paragraph(
            f"<b>{c1['candidate']}</b>",
            styles["Heading2"]
        )
    )

    elements.append(
        Paragraph(
            f"Positive: {c1['sentiment']['positive']}",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"Negative: {c1['sentiment']['negative']}",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"Neutral: {c1['sentiment']['neutral']}",
            styles["BodyText"]
        )
    )


    # ---------------------------------
    # CANDIDATE 2
    # ---------------------------------

    c2 = data["candidate2"]

    elements.append(
        Spacer(1, 20)
    )

    elements.append(
        Paragraph(
            f"<b>{c2['candidate']}</b>",
            styles["Heading2"]
        )
    )

    elements.append(
        Paragraph(
            f"Positive: {c2['sentiment']['positive']}",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"Negative: {c2['sentiment']['negative']}",
            styles["BodyText"]
        )
    )

    elements.append(
        Paragraph(
            f"Neutral: {c2['sentiment']['neutral']}",
            styles["BodyText"]
        )
    )


    # ---------------------------------
    # BUILD PDF
    # ---------------------------------

    doc.build(elements)

    return file_path