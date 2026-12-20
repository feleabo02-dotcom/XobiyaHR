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
        Schema::create('contacts', function (Builder $table): void {
            $table->id();
            $table->string('full_name', 200);
            $table->string('email', 200)->unique();
            $table->string('phone', 50)->nullable();
            $table->string('type', 50)->default('employee');
            $table->string('status', 50)->default('active');
            $table->string('amharic_name', 200)->nullable();
            $table->string('address_line1', 300)->nullable();
            $table->string('address_line2', 300)->nullable();
            $table->string('city', 100)->nullable();
            $table->string('state_region', 100)->nullable();
            $table->string('postal_code', 20)->nullable();
            $table->string('country', 100)->default('Ethiopia');
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index('email');
            $table->index('type');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contacts');
    }
};