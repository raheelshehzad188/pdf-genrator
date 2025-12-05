const puppeteer = require("puppeteer-core");
const os = require("os");
const path = require("path");

// Detect Chrome/Chromium path based on OS
function getChromePath() {
    const platform = os.platform();
    
    // Check if path is provided via environment variable
    if (process.env.CHROME_PATH) {
        return process.env.CHROME_PATH;
    }
    
    // Default paths for different OS
    const paths = {
        'darwin': '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', // Mac
        'linux': '/usr/bin/google-chrome' || '/usr/bin/chromium-browser' || '/usr/bin/chromium', // Linux
        'win32': 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' // Windows
    };
    
    return paths[platform] || null;
}

async function generatePDF(url, outputFile) {
    console.log("Generating PDF...");

    const chromePath = getChromePath();
    const launchOptions = {
        headless: true,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage", // Important for server environments
            "--disable-gpu"
        ]
    };
    
    // Only set executablePath if Chrome path is found
    if (chromePath) {
        launchOptions.executablePath = chromePath;
    }

    const browser = await puppeteer.launch(launchOptions);

    const page = await browser.newPage();

    await page.goto(url, {
        waitUntil: "networkidle0"
    });

    // Get absolute path
    const absolutePath = path.resolve(outputFile);
    
    await page.pdf({
        path: absolutePath,
        format: "A4",
        printBackground: true,
        margin: {
            top: "10mm",
            bottom: "10mm",
            left: "10mm",
            right: "10mm"
        }
    });

    await browser.close();
    console.log("PDF saved:", absolutePath);
    
    // Return full path
    return absolutePath;
}

async function testInBrowser(url) {
    console.log("Opening browser to test URL...");

    const chromePath = getChromePath();
    const launchOptions = {
        headless: false, // Visible browser
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage"
        ]
    };
    
    if (chromePath) {
        launchOptions.executablePath = chromePath;
    }

    const browser = await puppeteer.launch(launchOptions);

    const page = await browser.newPage();
    
    await page.goto(url, {
        waitUntil: "networkidle0"
    });

    console.log("Browser opened. Press Ctrl+C to close.");
    // Keep browser open - user can close manually
}

// Export functions for use in other files
module.exports = {
    generatePDF,
    testInBrowser
};

// Run directly if this file is executed
if (require.main === module) {
    const targetURL = "https://test.bcgolfguide.com/application/services/print_voucher.php?package_id=12894";
    const outputPDF = "voucher_123.pdf";

    // Get command line argument
    const mode = process.argv[2] || "test"; // Default to "test"

    if (mode === "pdf" || mode === "generate") {
        generatePDF(targetURL, outputPDF).catch(console.error);
    } else {
        testInBrowser(targetURL).catch(console.error);
    }
}
