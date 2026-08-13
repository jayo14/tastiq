from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .agent import run_agent


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def chat(request):
    """
    POST /api/v1/ai/chat/
    Body: { "message": str, "history": [{"role": "user"|"assistant", "content": str}] }
    Response: { "items": [ FoodChatItem, ... ] }
    """
    prompt = request.data.get('message', '').strip()
    if not prompt:
        return Response({'detail': 'message is required.'}, status=status.HTTP_400_BAD_REQUEST)

    history = request.data.get('history', [])
    if not isinstance(history, list):
        history = []

    # Sanitise history — keep only last 10 turns to avoid huge context
    history = history[-10:]

    items = run_agent(prompt=prompt, history=history, user=request.user)
    return Response({'items': items})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def recommendations(request):
    """
    GET /api/v1/ai/recommendations/
    Returns personalised meal recommendation cards.
    """
    from .tools import execute_tool
    limit = int(request.query_params.get('limit', 3))
    result = execute_tool('get_recommendations', {'limit': limit}, user=request.user)
    from .agent import _recommendation_item, _explanation_item

    items = []
    recs = result.get('recommendations', [])
    for rec in recs:
        items.append(_recommendation_item(
            rec['meal'],
            rec['reasons'][0] if rec.get('reasons') else 'A great match for your taste.',
            match=rec.get('score', 90),
        ))
    if recs:
        items.append(_explanation_item(
            'WHY THESE FIT YOUR TASTE',
            recs[0].get('reasons', ['Personalised for your flavour profile'])
        ))
    return Response({'items': items})
