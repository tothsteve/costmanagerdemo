from rest_framework.routers import DefaultRouter
from .views import CostCategoryViewSet, CostViewSet

router = DefaultRouter()
router.register('categories', CostCategoryViewSet)
router.register('costs', CostViewSet)

urlpatterns = router.urls
