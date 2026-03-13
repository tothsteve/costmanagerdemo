from rest_framework import serializers
from .models import CostCategory, Cost


class CostCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = CostCategory
        fields = '__all__'

    def validate(self, data):
        valid_from = data.get('valid_from', getattr(self.instance, 'valid_from', None))
        valid_to = data.get('valid_to')
        if valid_to and valid_from and valid_to <= valid_from:
            raise serializers.ValidationError(
                {'valid_to': 'valid_to must be after valid_from.'}
            )
        return data


class CostSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source='cost_category.type', read_only=True
    )

    class Meta:
        model = Cost
        fields = '__all__'

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Amount must be greater than 0.')
        return value
