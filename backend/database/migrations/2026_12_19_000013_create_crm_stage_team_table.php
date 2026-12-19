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
        Schema::create('crm_stage_team', function (Builder $table): void {
            $table->id();
            $table->foreignId('stage_id')->constrained('crm_stages')->onDelete('cascade');
            $table->foreignId('team_id')->constrained('crm_teams')->onDelete('cascade');

            $table->foreignKey(['stage_id', 'team_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('crm_stage_team');
    }
};