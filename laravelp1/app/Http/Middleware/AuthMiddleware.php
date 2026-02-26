<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Tymon\JWTAuth\Facades\JWTAuth;
use Tymon\JWTAuth\Exceptions\TokenExpiredException;
use Tymon\JWTAuth\Exceptions\TokenInvalidException;

class AuthMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        \Illuminate\Support\Facades\Log::info('AuthMiddleware triggered for path: ' . $request->path());
        if ($request->isMethod('OPTIONS')) {
            return $next($request);
        }

        try {
            JWTAuth::parseToken()->authenticate();
            return $next($request);

        } catch (TokenExpiredException $e) {
            return response()->json([
                'message' => 'Access token expired',
                'code' => 'token_expired',
            ], 401);

        } catch (TokenInvalidException $e) {
            return response()->json([
                'message' => 'Invalid token',
                'code' => 'token_invalid',
            ], 401);

        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Token not provided',
                'code' => 'token_missing',
            ], 401);
        }
    }
}