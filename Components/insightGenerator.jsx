import React from 'react';

const InsightGenerator = ({ data }) => {
    // Return nothing if there is no data yet
    if (!data || data.length === 0) return null;

    // 1. Logic to find the "Best Day" (Highest temperature)
    const bestDay = [...data].sort((a, b) => b.temperature - a.temperature)[0];

    // 2. Check for Heat Warning (> 35°C) 
    const hotDay = data.find(day => day.temperature > 35);

    // 3. Check for Cold Warning (< 5°C) 
    const coldDay = data.find(day => day.temperature < 5);

    return (
        <div style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            backgroundColor: "#f9f9f9"
        }}>
            <h3 style={{ margin: "0 0 10px 0" }}>Insight:</h3>

            {/* Best day recommendation */}
            <p><strong>Best day to go out:</strong> {bestDay.date} ({bestDay.temperature}°C)</p>

            {/* Safety Warnings */}
            {hotDay && (
                <p style={{ color: "red", fontWeight: "bold" }}>
                    ⚠️ Heat warning: Extreme heat expected on {hotDay.date} ({hotDay.temperature}°C)
                </p>
            )}

            {coldDay && (
                <p style={{ color: "blue", fontWeight: "bold" }}>
                    ⚠️ Cold warning: Very cold temperatures on {coldDay.date} ({coldDay.temperature}°C)
                </p>
            )}
        </div>
    );
};

export default InsightGenerator;