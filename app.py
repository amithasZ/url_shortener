from flask import Flask, request, redirect, render_template
import random
import string

app = Flask(__name__)

# In-memory storage for URL mappings
url_map = {}

def generate_short_code():
    """Generate a random short code."""
    return ''.join(random.choices(string.ascii_letters + string.digits, k=6))

@app.route('/')
def index():
    """Render the main page."""
    return render_template('index.html')

@app.route('/shorten', methods=['POST'])
def shorten():
    """Shorten the provided URL."""
    long_url = request.form.get('url')
    if not long_url:
        return render_template('index.html', error="URL is required")
    short_code = generate_short_code()
    url_map[short_code] = long_url
    short_url = f"http://localhost:5000/{short_code}"
    return render_template('index.html', short_url=short_url)

@app.route('/<short_code>')
def redirect_to_url(short_code):
    """Redirect to the original URL."""
    long_url = url_map.get(short_code)
    if long_url:
        return redirect(long_url)
    return "URL not found", 404

if __name__ == '__main__':
    app.run(debug=True)