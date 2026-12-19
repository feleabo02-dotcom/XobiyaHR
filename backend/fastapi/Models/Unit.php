<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Unit extends Model
{
    protected $table = 'product_units';

    protected $fillable = [
        'name',
        'amharic_name',
        'abbreviation',
        'is_active',
    ];

    public function products() {
        return $this->hasMany(Product::class);
    }

    public function scopeActive($query) {
        return $query->where('is_active', true);
    }
}