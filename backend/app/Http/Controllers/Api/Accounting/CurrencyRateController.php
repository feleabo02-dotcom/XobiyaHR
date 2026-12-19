<?php

namespace App\Http\Controllers\Api\Accounting;

use App\Http\Controllers\Api\ApiController;
use App\Models\CurrencyRate;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CurrencyRateController extends ApiController
{
    public function index(Request $request)
    {
        $query = CurrencyRate::query();

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin) {
            $query->where('company_id', $user->company_id);
        }

        $currencyFrom = $request->query('currency_from');
        if ($currencyFrom) {
            $query->where('currency_from', $currencyFrom);
        }

        $currencyTo = $request->query('currency_to');
        if ($currencyTo) {
            $query->where('currency_to', $currencyTo);
        }

        $isOfficial = $request->query('official');
        if ($isOfficial !== null) {
            $query->where('is_official', $isOfficial === 'true');
        }

        $sortBy = $request->query('sort_by', 'rate_date');
        $sortDir = $request->query('sort_dir', 'desc');
        $query->orderBy($sortBy, $sortDir);

        $perPage = $request->query('per_page', 20);
        $rates = $query->paginate($perPage);

        return $this->success($rates->items(), 'Currency rates retrieved successfully', 200);
    }

    public function show($id)
    {
        $rate = CurrencyRate::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $rate->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        return $this->success($rate, 'Currency rate retrieved successfully');
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'company_id' => 'required|exists:companies,id',
            'currency_from' => 'required|string|size:3',
            'currency_to' => 'required|string|size:3',
            'rate' => 'required|decimal:15,6',
            'rate_date' => 'required|date',
            'is_official' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $rate = CurrencyRate::create($data);

        return $this->success($rate, 'Currency rate created successfully', 201);
    }

    public function update(Request $request, $id)
    {
        $rate = CurrencyRate::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $rate->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        $validator = Validator::make($request->all(), [
            'currency_from' => 'sometimes|required|string|size:3',
            'currency_to' => 'sometimes|required|string|size:3',
            'rate' => 'sometimes|required|decimal:15,6',
            'rate_date' => 'sometimes|required|date',
            'is_official' => 'sometimes|nullable|boolean',
        ]);

        if ($validator->fails()) {
            return $this->error($validator->errors()->first(), 422);
        }

        $data = $validator->validated();
        $rate->fill($data)->save();

        return $this->success($rate, 'Currency rate updated successfully');
    }

    public function destroy($id)
    {
        $rate = CurrencyRate::findOrFail($id);

        // Company isolation
        $user = auth()->user();
        if (!$user->is_super_admin && $rate->company_id !== $user->company_id) {
            return $this->error('Access denied: company scope mismatch', 403);
        }

        $rate->delete();

        return $this->success(null, 'Currency rate deleted successfully');
    }
}