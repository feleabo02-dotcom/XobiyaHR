<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\SalesController;
use App\Http\Controllers\Api\PurchasingController;
use App\Http\Controllers\Api\InventoryController;
use App\Http\Controllers\Api\InvoicingController;
use App\Http\Controllers\Api\ReportController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Authentication
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/logout', [AuthController::class, 'logout']);

// Contacts module
Route::middleware('auth:sanctum')->group(function () {
    Route::apiResources([
        'contacts' => ContactController::class,
    ]);
});

// Products module
Route::apiResources([
    'products' => ProductController::class,
]);

// Sales module
Route::apiResources([
    'sales' => SalesController::class,
]);

// Purchasing module
Route::apiResources([
    'purchasing' => PurchasingController::class,
]);

// Inventory module
Route::apiResources([
    'warehouses' => \App\Http\Controllers\Api\Inventory\WarehouseController::class,
]);

// Product routes (inventory products)
Route::middleware('auth:sanctum')->get('/inventory/products', function (Request $request) {
    $controller = new \App\Http\Controllers\Api\Inventory\ProductController();
    return $controller->index($request);
});

Route::middleware('auth:sanctum')->get('/inventory/products/{product}', function (Request $request, $id) {
    $controller = new \App\Http\Controllers\Api\Inventory\ProductController();
    return $controller->show($request, \App\Models\Product::find($id));
});

// Invoicing module
Route::apiResources([
    'invoicing' => InvoicingController::class,
]);

// CRM module
Route::apiResources([
    'leads' => \App\Http\Controllers\Api\Crm\CrmLeadController::class,
    'stages' => \App\Http\Controllers\Api\Crm\CrmStageController::class,
    'teams' => \App\Http\Controllers\Api\Crm\CrmTeamController::class,
    'lost-reasons' => \App\Http\Controllers\Api\Crm\CrmLostReasonController::class,
    'recurring-plans' => \App\Http\Controllers\Api\Crm\CrmRecurringPlanController::class,
    'tags' => \App\Http\Controllers\Api\Crm\CrmTagController::class,
    'settings' => \App\Http\Controllers\Api\Crm\CrmSettingController::class,
    'activities' => \App\Http\Controllers\Api\Crm\CrmActivityController::class,
    'scoring-frequencies' => \App\Http\Controllers\Api\Crm\CrmScoringFrequencyController::class,
    'scoring-fields' => \App\Http\Controllers\Api\Crm\CrmScoringFieldController::class,
]);

// Reports module
Route::apiResources([
    'reports' => ReportController::class,
]);

// Accounting module
Route::apiResources([
    'accounts' => \App\Http\Controllers\Api\Accounting\AccountController::class,
    'journals' => \App\Http\Controllers\Api\Accounting\JournalController::class,
    'taxes' => \App\Http\Controllers\Api\Accounting\AccountTaxController::class,
    'payment-terms' => \App\Http\Controllers\Api\Accounting\PaymentTermController::class,
    'currency-rates' => \App\Http\Controllers\Api\Accounting\CurrencyRateController::class,
]);