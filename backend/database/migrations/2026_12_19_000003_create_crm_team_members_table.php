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
        Schema::create('crm_team_members', function (Builder $table): void {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->foreignId('team_id')->constrained('crm_teams')->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('assignment_domain')->nullable();
            $table->string('assignment_domain_preferred')->nullable();
            $table->boolean('assignment_optout')->default(false);
            $table->integer('assignment_max')->default(30);
            $table->integer('lead_day_count')->default(0);
            $table->integer('lead_month_count')->default(0);
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index('team_id');
            $table->index('user_id');
            $table->index('assignment_domain');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('crm_team_members');
    }
};