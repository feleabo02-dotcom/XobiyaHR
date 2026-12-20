<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('account_move', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->foreignId('journal_id')->references('id')->on('journals')->onDelete('cascade');
            $table->string('name', 200);
            $table->string('ref', 100)->nullable(); // reference number
            $table->date('date');
            $table->decimal('amount_total', 15, 2);
            $table->decimal('amount_residual', 15, 2)->default(0);
            $table->string('state', 20); // posted, draft, cancelled
            $table->string('move_type', 20); // entry, transfer, payment, receipt, etc.
            $table->timestamps();

            // Indexes
            $table->index('company_id');
            $table->index('journal_id');
            $table->index('date');
            $table->index('state');
            $table->index('move_type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('account_move');
    }
};