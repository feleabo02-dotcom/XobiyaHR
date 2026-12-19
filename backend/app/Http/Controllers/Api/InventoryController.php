<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\Inventory\WarehouseController as WarehouseController;
use App\Http\Controllers\Api\Inventory\ProductController as ProductController;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;

/**
 * Inventory API Controller
 * 
 * This controller delegates to the sub-namespace controllers
 * for warehouse and product inventory management.
 */
class InventoryController extends Controller
{
    /**
     * Handle incoming requests to the inventory endpoint.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return \Illuminate\Http\Response
     */
    public function handle(Request $request, $type = 'warehouses')
    {
        $route = $request->path();

        // Route to warehouse controller
        if (in_array($route, ['inventory', 'inventory/warehouses', 'inventory/{warehouse}'])) {
            $warehouseController = new WarehouseController();
            $reflection = new \ReflectionClass($warehouseController);
            $method = $reflection->getMethod('handle');
            $method->setAccessible(true);
            return $method->invoke($warehouseController, $request);
        }

        // Route to product controller
        if (in_array($route, ['inventory/products', 'inventory/{product}'])) {
            $productController = new ProductController();
            $reflection = new \ReflectionClass($productController);
            $method = $reflection->getMethod('handle');
            $method->setAccessible(true);
            return $method->invoke($productController, $request);
        }

        // Default: return warehouse listing
        $warehouseController = new WarehouseController();
        return $warehouseController->index($request);
    }
}