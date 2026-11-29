
const { reviewCode } = require("../services/geminiService");

const SUPPORTED_LANGUAGES = ["java", "python", "javascript"];
const MAX_CODE_LENGTH = 15000;

async function createReview(req, res) {
    try {
        const { language, code } = req.body;

        // Validate language
        if (!language || typeof language !== "string") {
            return res.status(400).json({
                success: false,
                message: "Please provide a programming language."
            });
        }

        const normalizedLanguage = language.toLowerCase();

        if (!SUPPORTED_LANGUAGES.includes(normalizedLanguage)) {
            return res.status(400).json({
                success: false,
                message: "Supported languages are Java, Python and JavaScript."
            });
        }

        // Validate source code
        if (!code || typeof code !== "string" || !code.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide source code to review."
            });
        }

        if (code.length > MAX_CODE_LENGTH) {
            return res.status(400).json({
                success: false,
                message: `Code must not exceed ${MAX_CODE_LENGTH} characters.`
            });
        }

        // Call Gemini service
        const review = await reviewCode(normalizedLanguage, code);

        return res.status(200).json({
            success: true,
            message: "Code review completed successfully.",
            data: review
        });

    } catch (error) {
    console.error("Code review error:", error.message);

    let message = "Unable to complete the AI code review. Please try again.";

    if (error.status === 429) {
        message = "AI service quota exceeded. Please try again later.";
    } else if (error.status === 401 || error.status === 403) {
        message = "AI service authentication failed. Please contact the administrator.";
    } else if (error.name === "SyntaxError") {
        message = "The AI returned an invalid response. Please try again.";
    } else if (error.name === "AbortError") {
        message = "The AI request timed out. Please try again.";
    }

    return res.status(502).json({
        success: false,
        message
    });
}
}

module.exports = { createReview };
