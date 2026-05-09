# Email Spam Detector

This is an NLP and Machine Learning based web application that predicts whether a message is spam or not spam.

The project uses text preprocessing techniques, TF-IDF vectorization, and a Multinomial Naive Bayes classifier for prediction.  
A FastAPI backend is connected with a simple frontend using JavaScript fetch API.

---

## Features

- Spam / Not Spam prediction
- NLP preprocessing pipeline
- TF-IDF vectorization
- FastAPI backend
- Frontend integration using JavaScript
- Interactive UI with sample messages

---

## Technologies Used

- Python
- Scikit-learn
- NLTK
- FastAPI
- HTML
- CSS
- JavaScript

---

## NLP Preprocessing

The following preprocessing steps were used:

- Lowercasing
- Tokenization
- Stopword removal
- Removing special characters
- Stemming

---

## Model Performance

- Accuracy: ~97%
- Precision: 1.0

---

## Project Structure

email_spam_detector/

backend/
- main.py
- model.pkl
- vectorizer.pkl

frontend/
- index.html
- style.css
- script.js

notebook/
- spam_model.ipynb

dataset/

requirements.txt

README.md

---

## How to Run

### Install dependencies

pip install -r requirements.txt

---

### Run backend server

cd backend

uvicorn main:app --reload

---

### Open frontend

Open `frontend/index.html` in browser.

---

## Future Improvements

- Deep learning based NLP models
- Better UI
- Deployment
- Email integration

---

## Author

Prathamesh Siddheshwar