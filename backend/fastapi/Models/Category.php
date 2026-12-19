<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $table = 'product_categories';

    protected $fillable = [
        'name',
        'amharic_name',
        'description',
        'is_active',
    ];

    public function products() {
        return $this->hasMany(Product::class);
    }

    public function scopeActive($query) {
        return $query->where('is_active', true);
    }
}