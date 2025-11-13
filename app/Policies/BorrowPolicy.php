<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Borrow;
use App\Models\Borrowing;

class BorrowPolicy
{
    public function viewAny(User $user): bool
    {
        return in_array($user->role, ['admin', 'librarian', 'user']);
    }


    public function view(User $user, Borrowing $borrowing): bool
    {
        // Admin/Librarian can see all, user can see only their own
        return in_array($user->role, ['admin', 'librarian']) || $borrowing->user_id === $user->id;
    }


    public function create(User $user): bool
    {
        // Students can borrow; librarians/admins can also create transactions manually
        return $user->hasAnyRole(['admin', 'librarian', 'student']);
    }

    public function update(User $user, Borrowing $borrow): bool
    {
        // Only admin or librarian can update (mark returned, etc.)
        return $user->hasAnyRole(['admin', 'librarian']);
    }

    public function delete(User $user, Borrowing $borrow): bool
    {
        return $user->hasAnyRole(['admin', 'librarian']);
    }
}
