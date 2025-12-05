const express = require("express");
const pdfGenerator = require("./pdf.js");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use(express.json());

// Serve static files (for test.html)
app.use(express.static(__dirname));

// Health check endpoint
app.get("/", (req, res) => {
    res.json({ 
        status: "running", 
        message: "PDF Generator API is running",
        endpoints: {
            generate: "POST /generate-pdf",
            health: "GET /"
        }
    });
});

// Handle GET request to /generate-pdf (show helpful message)
app.get("/generate-pdf", (req, res) => {
    res.json({
        error: "This endpoint requires POST method",
        message: "Use POST request to generate PDF",
        example: {
            method: "POST",
            url: "http://localhost:3000/generate-pdf",
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                url: "https://example.com",
                outputFile: "output.pdf"
            }
        },
        testPage: "http://localhost:3000/test.html"
    });
});

// PDF generation endpoint
app.post("/generate-pdf", async (req, res) => {
    try {
        const { url, outputFile } = req.body;
        
        if (!url) {
            return res.status(400).json({ 
                error: "URL is required",
                example: {
                    url: "https://example.com",
                    outputFile: "output.pdf"
                }
            });
        }

        const fileName = outputFile || `voucher_${Date.now()}.pdf`;
        
        console.log(`Generating PDF from: ${url}`);
        const fullPath = await pdfGenerator.generatePDF(url, fileName);
        
        res.json({ 
            success: true, 
            message: "PDF generated successfully",
            file: fileName,
            fullPath: fullPath,
            path: fullPath
        });
    } catch (error) {
        console.error("Error generating PDF:", error);
        res.status(500).json({ 
            error: "Failed to generate PDF",
            message: error.message 
        });
    }
});

app.listen(PORT, () => {
    console.log(`PDF Generator Server running on port ${PORT}`);
    console.log(`Access at: http://localhost:${PORT}`);
});

