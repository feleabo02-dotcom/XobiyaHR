<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Contact extends Model
{
    use SoftDeletes;

    protected $table = 'contacts';

    protected $fillable = [
        'full_name',
        'email',
        'phone',
        'type',
        'status',
        'amharic_name',
        'address_line1',
        'address_line2',
        'city',
        'state_region',
        'postal_code',
        'country',
        'notes',
    ];

    protected $casts = [
        'id' => 'integer',
        'type' => 'string',
        'status' => 'string',
    ];

    // Scopes
    public function scopeActive($query) {
        return $query->where('status', 'active');
    }

    public function scopeByType($query, $type) {
        return $query->where('type', $type);
    }

    // Accessors
    public function getFullNameAttribute($value) {
        return ucwords($value);
    }

    public function getEmailAttribute($value) {
        return strtolower($value);
    }
}