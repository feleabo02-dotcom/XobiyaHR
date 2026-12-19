<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('payment_terms', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('name', 100);
            $table->string('type', 20); // net, end_month, etc.
            $table->integer('days');
            $table->string('currency', 3)->default('ETB');
            $table->boolean('is_active')->default(true);
            $table->integer('sequence')->default(10);
            $table->text('description')->nullable();
            $table->timestamps();

            // Indexes
            $table->index('company_id');
            $table->index('type');
            $table->index('is_active');
            $table->index(['company_id', 'type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payment_terms');
    }
};