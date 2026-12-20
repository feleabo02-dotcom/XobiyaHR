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
        Schema::create('crm_stages', function (Builder $table): void {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('name', 150);
            $table->integer('sequence')->default(1);
            $table->boolean('is_won')->default(false);
            $table->integer('rotting_threshold_days')->default(0);
            $table->text('requirements')->nullable();
            $table->boolean('fold')->default(false);
            $table->integer('color')->default(11);
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index('company_id');
            $table->index('is_won');
            $table->index('sequence');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('crm_stages');
    }
};