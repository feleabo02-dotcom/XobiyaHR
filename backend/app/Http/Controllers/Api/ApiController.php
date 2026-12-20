<?php

namespace App\Http\Controllers\Api;

use App\Models\Company;
use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controller;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Auth;

class ApiController extends Controller
{
    protected function success($data, $message = 'OK', $code = 200): JsonResponse
    {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    protected function error($message, $code = 400): JsonResponse
    {
        return response()->json([
            'success' => false,
            'message' => $message,
        ], $code);
    }

    protected function noContent(): JsonResponse
    {
        return response()->json(['success' => true], 204);
    }

    protected function validateAndSave($validated, $model)
    {
        $model->fill($validated);
        $model->save();

        return $model;
    }

    protected function ensureCompanyScope($model)
    {
        $user = Auth::user();

        if ($user->is_super_admin) {
            return true;
        }

        if ($model->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        return true;
    }

    protected function currentCompanyId()
    {
        return Auth::user()?->company_id;
    }

    protected function handleValidationException(ValidationException $e): JsonResponse
    {
        return $this->error(implode(', ', $e->errors()[array_key_first($e->errors())]), 422);
    }
}