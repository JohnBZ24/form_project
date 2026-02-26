<?php

namespace App\Http\Controllers;

use App\Http\Requests\Auth\LoginRequest;
use App\Models\RefreshToken;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    /**
     * Login user and return JWT tokens.
     */
    public function login(LoginRequest $request)
    {
        // Optional: wrap in a transaction
        return DB::transaction(function () use ($request) {

            // Find user by email
            $user = User::where('email', $request->email)->first();

            // Check if user exists and password is correct
            if (!$user || !Hash::check($request->password, $user->password)) {
                return response()->json([
                    'message' => 'Invalid credentials',
                ], 401);
            }

            // Generate access token
            $accessToken = JWTAuth::fromUser($user);

            // Generate refresh token
            $refreshTokenString = RefreshToken::generateToken();

            // Store refresh token in database (hashed for security)
            RefreshToken::create([
                'user_id' => $user->id,
                'token' => hash('sha256', $refreshTokenString),
                'expires_at' => now()->addDays(7),
            ]);

            return response()->json([
            'message' => 'Login successful',
            'access_token' => $accessToken,
            'token_type' => 'bearer',
            'expires_in' => config('jwt.ttl') * 60,
            ], 200)->cookie(
            'refresh_token',
            $refreshTokenString,
            60 * 24 * 7, // 7 days
            '/',
            null,
            true,  // secure (HTTPS only)
            true   // httpOnly
            );
        });
    }

    /**
     * Refresh access token using refresh token.
     */
    public function refresh(Request $request)
    {
         $refreshTokenString = $request->cookie('refresh_token');

    if (!$refreshTokenString) {
        return response()->json([
            'message' => 'No refresh token cookie',
        ], 401);
    }

        $hashedToken = hash('sha256', $refreshTokenString);

        $refreshToken = RefreshToken::where('token', $hashedToken)->first();

        if ($refreshToken->isExpired()) {
            $refreshToken->delete();
            return response()->json([
                'message' => 'Refresh token expired',
            ], 401);
        }

        $user = $refreshToken->user;
        $newAccessToken = JWTAuth::fromUser($user);

        $newRefreshTokenString = RefreshToken::generateToken();
        $refreshToken->delete();

        RefreshToken::create([
            'user_id' => $user->id,
            'token' => hash('sha256', $newRefreshTokenString),
            'expires_at' => now()->addDays(7),
        ]);

        return response()->json([
        'message' => 'Token refreshed successfully',
        'access_token' => $newAccessToken,
        'token_type' => 'bearer',
        'expires_in' => config('jwt.ttl') * 60,
        ], 200)->cookie(
        'refresh_token',
        $newRefreshTokenString,
        60 * 24 * 7,
        '/',
        null,
        true,
        true
);
    }

    /**
     * Logout user (invalidate current refresh token).
     */
   public function logout(Request $request)
{
    $refreshTokenString = $request->cookie('refresh_token');

    if ($refreshTokenString) {
        $hashedToken = hash('sha256', $refreshTokenString);
        RefreshToken::where('token', $hashedToken)->delete();
    }

    return response()->json([
        'message' => 'Logged out successfully',
    ])->cookie('refresh_token', '', -1);
}

    /**
     * Logout from all devices (delete all refresh tokens).
     */
    public function logoutAll()
    {
        $user = JWTAuth::parseToken()->authenticate();

        $user->refreshTokens()->delete();

        return response()->json([
            'message' => 'Logged out from all devices',
        ], 200);
    }

    /**
     * Get authenticated user info.
     */
    public function me()
    {
        $user = JWTAuth::parseToken()->authenticate();

        return response()->json([
            'user' => $user,
        ], 200);
    }
}