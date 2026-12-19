<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseApiController;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContactController extends BaseApiController
{
    public function index(Request $request)
    {
        $query = Contact::query();

        // Filtering
        if ($request->has('type')) {
            $query->byType($request->type);
        }
        if ($request->has('status')) {
            $query->active(); // Could be more specific
        }
        if ($request->has('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('full_name', 'like', '%' . $request->search . '%')
                  ->orWhere('email', 'like', '%' . $request->search . '%');
            });
        }

        $perPage = $request->filled('per_page') ? $request->per_page : 15;
        $contacts = $query->paginate($perPage);

        return $this->successResponse($contacts);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'full_name' => 'required|string|max:200',
            'email' => 'required|string|email|max:200|unique:contacts',
            'phone' => 'nullable|string|max:50',
            'type' => 'required|in:employee,customer,supplier,vendor',
            'status' => 'required|in:active,inactive,archived',
            'amharic_name' => 'nullable|string|max:200',
            'address_line1' => 'nullable|string|max:300',
            'address_line2' => 'nullable|string|max:300',
            'city' => 'nullable|string|max:100',
            'state_region' => 'nullable|string|max:100',
            'postal_code' => 'nullable|string|20',
            'country' => 'nullable|string|100',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        $contact = Contact::create($validator->validated());

        return $this->successResponse($contact->load(), 'Contact created successfully', 201);
    }

    public function show($id)
    {
        $contact = Contact::find($id);

        if (!$contact) {
            return $this->notFoundResponse('Contact not found');
        }

        return $this->successResponse($contact);
    }

    public function update(Request $request, $id)
    {
        $contact = Contact::find($id);

        if (!$contact) {
            return $this->notFoundResponse('Contact not found');
        }

        $validator = Validator::make($request->all(), [
            'full_name' => 'sometimes|required|string|max:200',
            'email' => 'sometimes|required|string|email|max:200|unique:contacts,email,' . $contact->id,
            'phone' => 'sometimes|nullable|string|max:50',
            'status' => 'sometimes|required|in:active,inactive,archived',
            'amharic_name' => 'nullable|string|max:200',
            'address_line1' => 'nullable|string|max:300',
            'address_line2' => 'nullable|string|max:300',
            'city' => 'nullable|string|max:100',
            'state_region' => 'nullable|string|max:100',
            'postal_code' => 'nullable|string|20',
            'country' => 'nullable|string|100',
            'notes' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse('Validation failed', $validator->errors()->all(), 422);
        }

        $contact->update($validator->validated());

        return $this->successResponse($contact->load(), 'Contact updated successfully');
    }

    public function destroy($id)
    {
        $contact = Contact::find($id);

        if (!$contact) {
            return $this->notFoundResponse('Contact not found');
        }

        $contact->delete();

        return $this->successResponse([], 'Contact deleted successfully');
    }
}