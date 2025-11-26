# Email Troubleshooting & Configuration Guide

## 1. Gmail Configuration (Critical)

The most common reason for email failure is incorrect configuration.

### Step 1: Create Google App Password
**Do not use your regular Gmail password.** You must generate an App Password.
1.  Go to your [Google Account Security Settings](https://myaccount.google.com/security).
2.  Enable **2-Step Verification** if not already enabled.
3.  Search for **"App passwords"** in the search bar at the top (or look under "Signing in to Google").
4.  Create a new App Password (name it "Website" or similar).
5.  Copy the 16-character password (e.g., `abcd efgh ijkl mnop`).

### Step 2: Configure `.env`
1.  In the `server` directory, create a file named `.env` (if it doesn't exist).
2.  Add the following lines:
    ```env
    PORT=3000
    EMAIL_USER=your-email@gmail.com
    EMAIL_PASS=abcd efgh ijkl mnop
    ```
    *Replace with your actual email and the App Password you just generated.*

## 2. Common Errors

### "Invalid login" or "Username and Password not accepted"
-   **Cause**: Wrong password or using regular password instead of App Password.
-   **Fix**: Generate a new App Password and update `.env`.

### "ECONNREFUSED"
-   **Cause**: Server cannot connect to Gmail (firewall or network issue).
-   **Fix**: Check internet connection. Ensure port 465 or 587 is not blocked.

### "Message sent" in logs but no email received
-   **Cause**: Email went to Spam/Junk folder.
-   **Fix**: Check Spam folder. Mark as "Not Spam".

## 3. Testing
1.  Start the server: `npm run server`
2.  Go to the Contact Page on the website.
3.  Fill out the form and submit.
4.  Check the server terminal for "Message sent: <ID>".
