<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Contact;
use App\Models\Product;
use App\Models\Sale;
use App\Models\Purchase;
use App\Models\Inventory;
use App\Models\Invoice;
use App\Models\Report;

class BaseApiController extends Controller
{
    protected function successResponse($data, $message = 'Success', $code = 200) {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    protected function errorResponse($message, $errors = [], $code = 400) {
        return response()->json([
            'success' => false,
            'message' => $message,
            'errors' => $errors,
        ], $code);
    }

    protected function notFoundResponse($message = 'Not found') {
        return $this->errorResponse($message, [], 404);
    }

    protected function validationResponse(Request $request, $name) {
        $errors = $request->validate($name . '.*.rules') ?? [];
        return $this->errorResponse('Validation failed', $errors, 422);
    }
}