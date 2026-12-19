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
        Schema::create('products', function (Builder $table): void {
            $table->id();
            $table->string('sku', 50)->unique();
            $table->string('name', 200);
            $table->string('amharic_name', 200)->nullable();
            $table->text('description')->nullable();
            $table->foreignId('category_id')->constrained('product_categories')->onDelete('set null');
            $table->foreignId('unit_id')->constrained('product_units')->onDelete('set null');
            $table->decimal('cost_price', 12, 2);
            $table->decimal('sale_price', 12, 2);
            $table->integer('stock_quantity')->default(0);
            $table->integer('minimum_stock')->default(5);
            $table->integer('maximum_stock')->nullable();
            $table->boolean('track_inventory')->default(true);
            $table->boolean('is_active')->default(true);
            $table->string('barcode', 100)->nullable();
            $table->text('metadata')->nullable();
            $table->timestamps();

            $table->index('sku');
            $table->index('is_active');
            $table->index('category_id');
            $table->index('unit_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};