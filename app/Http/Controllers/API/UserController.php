<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    public function index(Request $req)
    {
        $this->authorize('viewAny', User::class); // admin only
        $perPage = $req->query('per_page', 10);
        $users = User::paginate($perPage);
        return response()->json($users);
    }

    public function store(Request $request)
    {
        $this->authorize('create', User::class);

        $data = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|min:6',
            'role' => 'required|in:admin,librarian,student'
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => bcrypt($data['password']),
        ]);

        $user->assignRole($data['role']);

        return response()->json($user);
    }


    public function update(Request $req, User $user)
    {
        $this->authorize('update', $user);
        $data = $req->validate(['name' => 'nullable', 'email' => 'nullable|email|unique:users,email,' . $user->id, 'role' => 'nullable|in:admin,librarian,student']);
        $user->update(collect($data)->except('role')->toArray());
        if (isset($data['role'])) {
            $user->syncRoles([$data['role']]);
        }
        return response()->json($user);
    }

    public function destroy(User $user)
    {
        $this->authorize('delete', $user);
        $user->delete();
        return response()->json(null, 204);
    }
}
