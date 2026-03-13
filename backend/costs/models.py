from django.db import models
from django.core.validators import MinValueValidator
from django.utils import timezone
from decimal import Decimal


class CostCategory(models.Model):
    type = models.CharField(max_length=100)
    valid_from = models.DateField(default=timezone.now, blank=True)
    valid_to = models.DateField(null=True, blank=True)

    class Meta:
        db_table = 'cost_category'
        verbose_name_plural = 'cost categories'

    def __str__(self):
        return self.type


class Currency(models.TextChoices):
    EUR = 'EUR', 'Euro'
    USD = 'USD', 'US Dollar'
    HUF = 'HUF', 'Hungarian Forint'


class Cost(models.Model):
    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.01'))],
    )
    currency = models.CharField(
        max_length=3,
        choices=Currency.choices,
        default=Currency.HUF,
    )
    cost_category = models.ForeignKey(
        CostCategory,
        on_delete=models.RESTRICT,
        related_name='costs',
    )
    cost_date = models.DateField(default=timezone.now, blank=True)
    description = models.TextField(default='', blank=True)

    class Meta:
        db_table = 'costs'
        indexes = [
            models.Index(fields=['cost_date'], name='idx_costs_cost_date'),
            models.Index(fields=['cost_category'], name='idx_costs_category'),
        ]

    def __str__(self):
        return f'{self.amount} {self.currency} - {self.cost_category}'
