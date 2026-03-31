from django.db import models

class Tour(models.Model):
    """Tour model representing available tours"""
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    duration = models.IntegerField(help_text="Duration in hours")
    image = models.ImageField(upload_to='tour_images/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'tours'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.name} - {self.location}"
