<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Http\Requests\Auth\RegisterRequest;

class UserController extends Controller
{
    /**
     * Register a new user.
     * 
     * Laravel best practice: Use Form Requests for validation,
     * and work directly with Eloquent models for simple operations.
     * 
     * Note: No need for Hash::make() because the User model has
     * 'password' => 'hashed' in casts(), which auto-hashes it.
     */
    public function register(RegisterRequest $request)
    {
        // Form Request already validated the data
        // Password will be automatically hashed by the 'hashed' cast in User model
        
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password, // Auto-hashed by model cast
        ]);

        return response()->json([
            'message' => 'User registered successfully',
            'user' => $user,
        ], 201);
    }
    
    public function getAll()
    {
        \Illuminate\Support\Facades\Log::info('UserController@getAll accessed');
        return response()->json(User::orderBy('id','asc')->paginate(10));
    }
    
    public function getEmailAscending()
    {
        return response()->json(User::orderBy('email','asc')->paginate(10));
    }
    
    public function getEmailDescending()
    {
        return response()->json(User::orderBy('email','desc')->paginate(10));
    }
    
    public function getNameAscending()
    {
        return response()->json(User::orderBy('name','asc')->paginate(10));
    }
    
    public function getNameDescending()
    {
        return response()->json(User::orderBy('name','desc')->paginate(10));
    }
}