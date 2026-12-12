# AI Voice Receptionist

## Project Overview

An AI-powered voice receptionist designed for dental clinics to automate patient inquiries, capture appointment requests, reduce missed call opportunities, and streamline follow-up management.

The solution integrates Vapi AI with Google Apps Script and Google Sheets through webhooks to process structured conversation data and provide operational insights through an analytics dashboard.

## Project Demonstration

[Watch the full project walkthrough on Loom (approximately 15 minutes)](https://www.loom.com/share/e047ea9b8f51454cb8afae1293d1d317)

## Key Features

- Natural AI-powered voice conversations
- Automated patient inquiry handling
- Appointment request collection
- Structured conversation data extraction
- Automated call logging
- Call summaries and outcome tracking
- Follow-up identification
- Call duration calculation
- Token-based webhook authentication
- Duplicate call record prevention
- Concurrent request handling
- Spreadsheet formula injection protection
- Exception handling
- Call analytics dashboard

## Technologies Used

| Technology | Purpose |
|---|---|
| Vapi AI | Voice assistant and conversation management |
| JavaScript | Backend processing logic |
| Google Apps Script | Webhook integration and automation |
| Google Sheets | Data storage and reporting |
| Webhooks | Event-driven communication |
| JSON | Structured data exchange |
| Mermaid | System architecture visualization |

## System Architecture

```mermaid
flowchart TD
    A[Patient Phone Call] --> B[Vapi AI Voice Assistant]
    B --> C[Structured Data Extraction]
    C --> D[End-of-Call Webhook]
    D --> E[Google Apps Script]
    E --> F{Token Validation}
    F -->|Invalid| G[Reject Request]
    F -->|Valid| H[Duplicate Call Check]
    H -->|Duplicate| I[Skip Record]
    H -->|New Call| J[Data Sanitization]
    J --> K[Google Sheets]
    K --> L[Analytics Dashboard]
```

## How It Works

1. A patient interacts with the AI voice receptionist.
2. The assistant handles inquiries and collects appointment preferences.
3. Vapi extracts structured information from the conversation.
4. An end-of-call webhook sends the call report to Google Apps Script.
5. The backend validates the webhook authentication token.
6. The system checks the call ID to prevent duplicate records.
7. Incoming data is sanitized before storage.
8. Call duration is calculated using start and end timestamps.
9. Processed call information is stored in Google Sheets.
10. The analytics dashboard provides visibility into call outcomes and appointment requests.

## Data Collection

The system captures the following information:

- Call ID
- Call timestamp
- Patient name
- Appointment type
- Preferred appointment date
- Preferred appointment time
- Appointment request confirmation
- Follow-up requirement
- Call outcome
- Call summary
- Call duration
- Call cost

## Security and Reliability

- Token-based webhook authentication
- Configuration management using Script Properties
- Duplicate record prevention using unique call IDs
- Concurrency control using LockService
- Spreadsheet formula injection protection
- Exception handling with structured JSON responses

## Analytics Dashboard

The Google Sheets dashboard provides insights into:

- Call volume
- Call outcomes
- Appointment requests
- Pending follow-ups

## Project Screenshots

### AI Voice Assistant Configuration

Mia uses Soniox v6 for transcription, OpenAI GPT-4.1 Mini for conversation handling, and Vapi Clara v2 for voice output.

![Vapi assistant configuration](vapi-configuration.png)

### Appointment Tracker

Structured call reports are stored in Google Sheets for appointment request tracking and follow-up management.

![Anonymized appointment tracker](appointment-tracker.png)

### Analytics Dashboard

| Demo metric | Result |
|---|---:|
| Total calls | 4 |
| Appointment requests | 3 |
| Request conversion rate | 75% |
| Follow-ups required | 3 |
| Total call cost | $0.473 |
| Average call duration | 97.75 seconds |
| Potential appointment value | ₹4,500 |
| Estimated administrative time saved | 15 minutes |

![Dashboard overview](dashboard-overview.png)

![Follow-up analysis](follow-up-analysis.png)

These results describe four demonstration calls, not production performance. Request conversion measures appointment requests rather than completed bookings. Potential value assumes ₹1,500 per request; estimated time savings assume five minutes per request. Neither represents measured revenue or realized savings.

## Repository Structure

```text
AI-Voice-Receptionist/
|
|-- src/
|   |-- macros.gs
|
|-- examples/
|   |-- sample-payload.json
|
|-- dashboard-overview.png
|-- follow-up-analysis.png
|-- appointment-tracker.png
|-- vapi-configuration.png
|-- README.md
```

## Configuration and Setup

1. Create a Google Spreadsheet.
2. Create a worksheet named Appointments.
3. Add column headers in the order listed in the Data Collection section.
4. Open Extensions > Apps Script.
5. Copy the source code from src/macros.gs.
6. Run the setup function to initialize the spreadsheet ID and webhook token.
7. Configure OUTPUT_ID in Script Properties using your Vapi structured output ID.
8. Deploy the Apps Script as a web application with access settings that allow Vapi to send requests.
9. Configure the Vapi end-of-call webhook with the deployment URL and authentication token.
10. Test the integration using demonstration data.

## Configuration Properties

| Property | Description |
|---|---|
| SHEET_ID | Google Spreadsheet identifier |
| WEBHOOK_TOKEN | Webhook authentication token |
| OUTPUT_ID | Vapi structured output identifier |

Configuration values should be stored securely and must not be committed to the public repository.

## Sample Payload

The examples/sample-payload.json file contains a fictional webhook payload demonstrating the expected call report structure.

Replace YOUR_OUTPUT_ID with the configured structured output identifier when testing.

## Business Benefits

- Helps reduce missed appointment opportunities
- Reduces manual administrative work
- Automates call documentation
- Supports patient follow-up management
- Improves visibility into appointment requests
- Demonstrates AI-driven business workflow automation

## Future Enhancements

- Real-time appointment availability checking
- Calendar integration
- Automated appointment reminders
- CRM integration
- Enhanced analytics and reporting
- Multilingual voice support
- Automated integration testing

## Project Status

Functional prototype developed for demonstration purposes.

The original integration was used for a demonstration. The sanitized public source code requires configuration and independent testing before deployment.

## Privacy and Disclaimer

This project uses fictional demonstration data.

Appointment requests do not represent confirmed clinical bookings. The prototype is not intended for production healthcare use without additional security, privacy, compliance, and reliability assessments.

## Author

**Sai Priiya Pasam**

Master of Science in Advanced Data Analytics  
University of North Texas

Interests: Software Engineering, Backend Development,
Generative AI, Data Engineering, and Business Automation.
