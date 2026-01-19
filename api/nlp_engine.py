import random
import re

class NLPEngine:
    def __init__(self):
        self.intents = {
            "GREETING": {
                "patterns": [r"hello", r"hi", r"hey", r"good morning", r"good afternoon"],
                "responses": [
                    "Hello! I am your AI Banking Assistant. How can I help you today?",
                    "Hi there! How can I assist you with your account?",
                    "Greetings! What can I do for you today?"
                ]
            },
            "CHECK_BALANCE": {
                "patterns": [r"balance", r"amount", r"how much money", r"my balance"],
                "responses": [
                    "Your current account balance is $5,430.50.",
                    "You have $5,430.50 in your primary savings account."
                ]
            },
            "LOAN_ENQUIRY": {
                "patterns": [r"loan", r"borrow", r"home loan", r"personal loan", r"interest rate"],
                "responses": [
                    "We offer Personal Loans at 8.5% interest and Home Loans at 7.2%. Would you like more details?",
                    "I can help you with loan applications. Are you interested in Personal, Home, or Car loans?"
                ]
            },
            "HELP": {
                "patterns": [r"help", r"support", r"can you do", r"assistance"],
                "responses": [
                    "I can help you check your balance, inquire about loans, or connect you with a live agent.",
                    "Sure! I am trained to handle banking queries like balance checks, loan info, and technical support."
                ]
            },
            "THANKS": {
                "patterns": [r"thanks", r"thank you", r"ok", r"cool"],
                "responses": [
                    "You're welcome! Is there anything else I can help with?",
                    "Glad I could help!",
                    "Happy to assist!"
                ]
            }
        }

    def process(self, text):
        text = text.lower()
        for intent, data in self.intents.items():
            for pattern in data["patterns"]:
                if re.search(pattern, text):
                    return intent, 0.95
        return "UNKNOWN", 0.0
            
    def get_response(self, intent):
        if intent in self.intents:
            return random.choice(self.intents[intent]["responses"])
        return "I'm sorry, I didn't quite catch that. Could you please rephrase your request?"
