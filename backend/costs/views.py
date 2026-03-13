from rest_framework import viewsets
from .models import CostCategory, Cost
from .serializers import CostCategorySerializer, CostSerializer


class CostCategoryViewSet(viewsets.ModelViewSet):
    queryset = CostCategory.objects.all().order_by('-valid_from')
    serializer_class = CostCategorySerializer


class CostViewSet(viewsets.ModelViewSet):
    queryset = Cost.objects.select_related('cost_category').all().order_by('-cost_date', '-id')
    serializer_class = CostSerializer
