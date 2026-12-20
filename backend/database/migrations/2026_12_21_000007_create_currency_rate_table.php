<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('currency_rate', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('currency_from', 3)->default('ETB');
            $table->string('currency_to', 3)->default('USD');
            $table->decimal('rate', 15, 6);
            $table->date('rate_date');
            $table->boolean('is_official')->default(true);
            $table->timestamps();

            // Indexes
            $table->index(['currency_from', 'currency_to', 'rate_date']);
            $table->index('is_official');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('currency_rate');
    }
};