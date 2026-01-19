from django.http import JsonResponse
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import Conversation, Message
from .serializers import MessageSerializer
from .nlp_engine import NLPEngine
from django.contrib.auth.models import User

def index(request):
    return JsonResponse({
        "status": "Chatbot Backend is Running",
        "api_endpoints": {
            "chat": "/api/chat/",
            "history": "/api/history/"
        }
    })

class ChatView(APIView):
    def post(self, request):
        text = request.data.get('text')
        username = request.data.get('username') or 'user'
        
        if not text:
            return Response({"error": "No text provided"}, status=status.HTTP_400_BAD_REQUEST)

        user, _ = User.objects.get_or_create(username=username)
        
        # Get or create an active conversation
        conversation, created = Conversation.objects.get_or_create(
            user=user, is_active=True
        )

        # Save user message
        user_message = Message.objects.create(
            conversation=conversation,
            sender='USER',
            text=text
        )

        # Process message via NLP Engine
        nlp = NLPEngine()
        intent, confidence = nlp.process(text)
        response_text = nlp.get_response(intent)

        # Save bot message
        bot_message = Message.objects.create(
            conversation=conversation,
            sender='BOT',
            text=response_text,
            intent=intent,
            confidence=confidence
        )

        return Response({
            "user_message": MessageSerializer(user_message).data,
            "bot_message": MessageSerializer(bot_message).data
        }, status=status.HTTP_201_CREATED)

class ConversationHistoryView(APIView):
    def get(self, request):
        username = request.query_params.get('username') or 'user'
        messages = Message.objects.filter(conversation__user__username=username).order_by('timestamp')
        serializer = MessageSerializer(messages, many=True)
        return Response(serializer.data)
