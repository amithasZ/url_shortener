# Simple URL Shortener

A simple web application to shorten URLs, built with Python (Flask), HTML, CSS, and JavaScript.

## Features

- Shorten long URLs into short codes
- Redirect from short URLs to original URLs
- Simple web interface

## Requirements

- Python 3.x
- Flask

## Installation

1. Clone or download the project.
2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

## Running the Application

Run the Flask app:
```
python app.py
```

The application will be available at `http://localhost:5000`.

## Usage

1. Open the web page in your browser.
2. Enter a long URL in the input field.
3. Click "Shorten URL".
4. Copy the generated short URL and use it.

## Project Structure

- `app.py`: Main Flask application
- `templates/index.html`: HTML template for the main page
- `static/css/style.css`: CSS styles
- `static/js/script.js`: JavaScript for interactivity
- `requirements.txt`: Python dependencies