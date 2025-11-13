<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;

class BookController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum')->except(['index', 'show']);
    }

    public function index(Request $request)
    {
        $perPage = $request->query('per_page', 10); // default 10 per page
        $search = $request->query('search'); 

        $query = Book::query();

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('author', 'like', "%{$search}%")
                    ->orWhere('isbn', 'like', "%{$search}%");
            });
        }

        return response()->json($query->paginate($perPage));
    }


    public function store(Request $request)
    {
        $this->authorize('create', Book::class);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'quantity' => 'required|integer|min:1',
            'isbn' => 'nullable|string|max:255|unique:books,isbn',
            'description' => 'nullable|string',
            'publisher' => 'nullable|string|max:255',
            'published_year' => 'nullable|integer|min:1000|max:' . date('Y'),
        ]);

        return Book::create($data);
    }




    public function show(Book $book)
    {
        return response()->json($book);
    }

    public function update(Request $req, Book $book)
    {
        $this->authorize('update', $book);

        $data = $req->validate([
            'title' => 'required|string|max:255',
            'author' => 'nullable|string|max:255',
            'quantity' => 'nullable|integer|min:1',
            'isbn' => "nullable|string|max:255|unique:books,isbn,{$book->id}",
            'description' => 'nullable|string',
            'publisher' => 'nullable|string|max:255',
            'published_year' => 'nullable|integer|min:1000|max:' . date('Y'),
        ]);

        // Convert empty strings to null
        foreach ($data as $key => $value) {
            if ($value === '') {
                $data[$key] = null;
            }
        }

        $book->update($data);

        return response()->json($book);
    }


    public function destroy(Book $book)
    {
        $this->authorize('delete', $book);
        $book->delete();
        return response()->json(null, 204);
    }

    
}
