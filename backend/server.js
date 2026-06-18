const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate-report", (req, res) => {

    const { scores } = req.body;

    if (
        !scores ||
        scores.length === 0 ||
        scores.some(score => score === "" || score === null)
    ) {
        return res.status(400).json({
            message: "Assessment Incomplete"
        });
    }

    const total = scores.reduce(
        (sum, score) => sum + Number(score),
        0
    );

    const overallScore =
        Math.round(total / scores.length);

    let summary;
    let recommendation;

    if (overallScore >= 90) {
        summary = "Excellent Performance";
        recommendation = "Strongly Proceed";
    } else if (overallScore >= 75) {
        summary = "Good Performance";
        recommendation = "Proceed";
    } else if (overallScore >= 50) {
        summary = "Average Performance";
        recommendation = "Needs Improvement";
    } else {
        summary = "Poor Performance";
        recommendation = "Reassess";
    }

    res.json({
        overall_score: overallScore,
        performance_summary: summary,
        recommendation: recommendation
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});