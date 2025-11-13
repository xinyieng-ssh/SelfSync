<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Book;

class BookPolicy
{
    public function viewAny(?User $user): bool
    {
        return true; // anyone (even students) can view
    }

    public function view(?User $user, Book $book): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return in_array($user->role, ['admin', 'librarian']);
    }

    public function update(User $user, Book $book): bool
    {
        return in_array($user->role, ['admin', 'librarian']);
    }

    public function delete(User $user, Book $book): bool
    {
        return in_array($user->role, ['admin', 'librarian']);
    }

}
