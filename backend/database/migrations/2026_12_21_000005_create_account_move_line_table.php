<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('account_move_line', function (Blueprint $table) {
            $table->id();
            $table->foreignId('move_id')->references('id')->on('account_move')->onDelete('cascade');
            $table->foreignId('account_id')->references('id')->on('accounts')->onDelete('cascade');
            $table->foreignId('journal_id')->references('id')->on('journals')->onDelete('cascade');
            $table->string('name', 200);
            $table->string('debit_currency', 3)->default('ETB');
            $table->string('credit_currency', 3)->default('ETB');
            $table->decimal('debit', 15, 2)->default(0);
            $table->decimal('credit', 15, 2)->default(0);
            $table->decimal('amount_currency', 15, 2)->default(0);
            $table->decimal('currency_rate', 10, 2)->default(1);
            $table->string('partner_type', 20)->nullable(); // customer, vendor
            $table->foreignId('partner_id')->nullable()->references('id')->on('contacts')->onDelete('set null');
            $table->string('analytic_account', 50)->nullable();
            $table->string('tax_code', 50)->nullable();
            $table->decimal('tax_amount', 15, 2)->default(0);
            $table->string('tax_exigible', 20)->nullable(); // yes, no, differential
            $table->integer('sequence')->default(10);
            $table->boolean('display_type')->nullable(); // 'awaiting_payment', 'view', etc.
            $table->timestamps();

            // Indexes
            $table->index('move_id');
            $table->index('account_id');
            $table->index('journal_id');
            $table->index(['move_id', 'sequence']);
            $table->index('partner_type');
            $table->index('tax_code');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('account_move_line');
    }
};