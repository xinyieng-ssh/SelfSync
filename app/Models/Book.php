<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'author',
        'isbn',
        'description',
        'quantity',
        'publisher',
        'published_year',
        'cover_url',
    ];

    public function borrowings()
    {
        return $this->hasMany(Borrowing::class);
    }
}
