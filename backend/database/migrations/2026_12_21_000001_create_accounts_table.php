<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('accounts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('code', 50)->unique();
            $table->string('name', 150);
            $table->string('amharic_name', 150)->nullable();
            $table->text('description')->nullable();
            $table->string('account_type', 50); // receivable, payable, expense, income, asset, liability, equity
            $table->string('parent_code', 50)->nullable();
            $table->boolean('is_active')->default(true);
            $table->boolean('is_system')->default(false);
            $table->integer('sequence')->default(10);
            $table->string('currency', 3)->default('ETB');
            $table->json('attributes')->nullable(); // additional attributes
            $table->timestamps();

            // Indexes
            $table->index('company_id');
            $table->index('account_type');
            $table->index('is_active');
            $table->index(['company_id', 'parent_code']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('accounts');
    }
};