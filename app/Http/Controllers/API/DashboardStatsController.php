<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\User;
use App\Models\Borrowing;

class DashboardStatsController extends Controller
{
    public function index()
    {
        return response()->json([
            'totalBooks' => Book::sum('quantity'),
            'borrowers' => Borrowing::distinct('user_id')->count('user_id'),
            'borrowedBooks' => Borrowing::whereNull('returned_at')->count(),
            'totalUsers' => User::count(),
        ]);
    }
}
