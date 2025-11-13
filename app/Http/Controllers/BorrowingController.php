<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Borrowing;
use Illuminate\Http\Request;

class BorrowingController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    public function index(Request $request)
    {
        $user = $request->user(); // get authenticated user

        $query = \App\Models\Borrowing::with(['book', 'user']);

        if ($user->role === 'student') {
            $query->where('user_id', $user->id);
        }

        if ($request->has('user_id') && in_array($user->role, ['admin', 'librarian'])) {
            $query->where('user_id', $request->user_id);
        }

        return $query->paginate(10);
    }


    public function store(Request $req)
    {
        $data = $req->validate([
            'book_id' => 'required|exists:books,id',
            'borrowed_at' => 'nullable|date',
            'due_at' => 'nullable|date'
        ]);

        $userId = $req->user()->hasRole('student') ? $req->user()->id : ($req->input('user_id') ?? $req->user()->id);

        $book = Book::findOrFail($data['book_id']);

        if ($book->quantity < 1) {
            return response()->json(['message' => 'Book not available.'], 422);
        }

        $book->decrement('quantity');

        $borrowing = Borrowing::create([
            'user_id' => $userId,
            'book_id' => $book->id,
            'borrowed_at' => $data['borrowed_at'] ?? now(),
            'due_at' => $data['due_at'] ?? now()->addWeeks(2),
            'status' => 'borrowed'
        ]);

        return response()->json([
            'message' => 'Book borrowed successfully!',
            'borrowing' => $borrowing
        ], 201);
    }


    public function show(Borrowing $borrowing)
    {
        $this->authorize('view', $borrowing);
        return response()->json($borrowing->load('book', 'user'));
    }

    public function update(Request $req, Borrowing $borrowing)
    {
        $this->authorize('update', $borrowing);
        $data = $req->validate([
            'returned_at' => 'nullable|date',
            'status' => 'nullable|in:borrowed,returned,overdue'
        ]);
        // If returned, increment book quantity
        if (isset($data['returned_at']) && !$borrowing->returned_at) {
            $borrowing->book->increment('quantity');
            $data['status'] = 'returned';
        }
        $borrowing->update($data);
        return response()->json($borrowing);
    }

    public function destroy(Borrowing $borrowing)
    {
        $this->authorize('delete', $borrowing);
        // decide whether deleting should restore quantity; adjust as needed
        if ($borrowing->status === 'borrowed') {
            $borrowing->book->increment('quantity');
        }
        $borrowing->delete();
        return response()->json(null, 204);
    }

    public function returnBook($id)
    {
        $borrowing = Borrowing::findOrFail($id);
        $borrowing->returned_at = now();
        $borrowing->status = 'returned';
        $borrowing->save();

        // increase book quantity back
        $borrowing->book->increment('quantity');

        return response()->json(['message' => 'Book returned successfully']);
    }

}

