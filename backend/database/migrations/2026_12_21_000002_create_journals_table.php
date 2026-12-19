<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('journals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('code', 20)->unique();
            $table->string('name', 100);
            $table->string('type', 50); // general, sales, purchase, bank, cash, etc.
            $table->string('currency', 3)->default('ETB');
            $table->string('presentation_domain', 50)->nullable(); // xml domain for line display
            $table->boolean('is_active')->default(true);
            $table->integer('sequence')->default(10);
            $table->text('description')->nullable();
            $table->timestamps();

            // Indexes
            $table->index('company_id');
            $table->index('type');
            $table->index('is_active');
            $table->index(['company_id', 'code']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('journals');
    }
};