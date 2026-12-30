import "dotenv/config";

const getOpenAIAPIResponse = async (message) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
            contents: [{
                parts: [{ text: message }]
            }]
        })
    };

    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
            options
        );
        const data = await response.json();
        console.log(data);

        if (!response.ok) {
            return "Gemini error: " + (data.error?.message || "Something went wrong");
        }

        return data.candidates[0].content.parts[0].text;
    } catch (err) {
        console.log(err);
        return "Sorry, I could not connect to Gemini.";
    }
};

export default getOpenAIAPIResponse;