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
        Schema::create('crm_scoring_frequencies', function (Builder $table): void {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->foreignId('team_id')->constrained('crm_teams')->onDelete('set null');
            $table->string('variable', 100); // field name like 'email', 'phone', 'stage_id'
            $table->string('value', 200); // field value
            $table->float('won_count')->default(0);
            $table->float('lost_count')->default(0);
            $table->integer('total_count')->default(0);
            $table->float('frequency')->default(0.1);
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index('company_id');
            $table->index('variable');
            $table->index('value');
            $table->index('active');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('crm_scoring_frequencies');
    }
};