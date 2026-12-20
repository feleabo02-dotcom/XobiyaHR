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
        Schema::create('reports', function (Builder $table): void {
            $table->id();
            $table->string('name', 200);
            $table->string('type', 50);  // sales, purchase, invoice, financial_summary
            $table->text('parameters')->nullable();  // JSON stored as text
            $table->string('file_path')->nullable();  // path to generated report file
            $table->datetime('generated_at')->nullable();
            $table->timestamps();

            $table->index('type');
            $table->index('generated_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};