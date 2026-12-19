<?php

namespace App\Http\Controllers\Api\Crm;

use App\Http\Controllers\Api\ApiController;
use App\Models\CrmSetting;

class CrmSettingController extends ApiController
{
    public function index(Request $request)
    {
        $query = CrmSetting::where('company_id', auth()->user()?->company_id);

        if ($request->has('key')) {
            $query->where('setting_key', $request->key);
        }

        $settings = $query->paginate($request->get('per_page', 50));

        return $this->success($settings);
    }

    public function show($id)
    {
        return $this->success(CrmSetting::findOrFail($id));
    }

    public function update(Request $request, $id)
    {
        $setting = CrmSetting::findOrFail($id);
        $this->ensureCompanyScope($setting);

        $validated = $request->validate([
            'value' => 'sometimes|string',
            'is_config' => 'sometimes|boolean',
        ]);

        $setting->update($validated);

        return $this->success($setting);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company_id' => 'required|exists:companies,id',
            'setting_key' => 'required|string|max:100',
            'value' => 'required|string',
            'is_config' => 'boolean',
        ]);

        $setting = CrmSetting::create($validated);

        return $this->created($setting);
    }
}