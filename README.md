# Profile Card Generator

A beginner-friendly full-stack application. Users enter their name, bio and optional image URL. The frontend sends the information to a Python Flask backend using an HTTP POST request. Flask validates and processes the data, then returns JSON. JavaScript displays the returned data in a profile card without refreshing the page.

## Requirements
- Python 3.9 or later
- pip

## Run the project

1. Extract the project ZIP and open the folder in your terminal.
2. Create a virtual environment (optional but recommended):

   Windows:
   ```
   python -m venv venv
   venv\Scripts\activate
   ```

   macOS/Linux:
   ```
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install Flask:
   ```
   pip install -r requirements.txt
   ```

4. Start the backend:
   ```
   python app.py
   ```

5. Open this address in your browser:
   http://127.0.0.1:5000

## Project structure

```
profile_card_generator/
├── app.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## How POST request works

- The HTML form collects the user's information.
- JavaScript prevents the normal page submission.
- `fetch()` sends a POST request to `/generate-profile`.
- Flask reads the JSON using `request.get_json()`.
- Flask validates the values and creates a profile object.
- `jsonify()` sends the profile back to the browser.
- JavaScript updates the profile card using the returned response.

## Important
The current version processes the submitted data and returns it to the frontend. It does not permanently save profiles in a database because database storage is not required by the stated task.
