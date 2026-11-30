from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Name
from .serializers import NameSerializer


@api_view(['GET', 'POST'])
def name_list(request):

    if request.method == 'GET':

        names = Name.objects.all().order_by('-id')

        serializer = NameSerializer(names, many=True)

        return Response(serializer.data)


    elif request.method == 'POST':

        serializer = NameSerializer(data=request.data)

        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )