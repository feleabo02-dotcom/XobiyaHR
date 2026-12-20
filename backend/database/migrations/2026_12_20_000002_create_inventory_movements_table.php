<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('inventory_movements', function (Builder $table): void {
            $table->id();
            $table->foreignId('product_id')->constrained('products')->onDelete('cascade');
            $table->foreignId('from_warehouse_id')->constrained('warehouses')->onDelete('set null');
            $table->foreignId('to_warehouse_id')->constrained('warehouses')->onDelete('set null');
            $table->integer('quantity')->default(0);
            $table->string('movement_type')->default('transfer'); // transfer, adjustment, sale, purchase, return
            $table->string('reference_type')->nullable(); // purchase_order_id, sales_order_id, etc.
            $table->string('reference_id')->nullable();
            $table->string('notes')->nullable();
            $table->foreignId('user_id')->constrained('users')->onDelete('set null');
            $table->timestamps();

            $table->index('product_id');
            $table->index('movement_type');
            $table->index('from_warehouse_id');
            $table->index('to_warehouse_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventory_movements');
    }
};